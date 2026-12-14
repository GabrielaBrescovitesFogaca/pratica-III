import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Button, Card, HelperText, TextInput } from "react-native-paper";
import { useAuthService } from "../services/useAuthService";

function traduzirErro(e) {
    switch (e?.code) {
        case "auth/invalid-email":
            return "E-mail inválido. Digite um e-mail no formato nome@dominio.com.";
        case "auth/email-already-in-use":
            return "Este e-mail já está cadastrado.";
        case "auth/weak-password":
            return "A senha deve ter pelo menos 6 caracteres.";
        case "auth/network-request-failed":
            return "Erro de conexão. Verifique sua internet.";
        default:
            return e?.message || "Ocorreu um erro inesperado.";
    }
}

export default function PageCadastro({ navigation }) {
    const { cadastrarEmailSenha } = useAuthService();
    const [usuario, setUsuario] = useState({
        nome: "",
        email: "",
        senha: "",
        telefone: "",
    });
    const [loading, setLoading] = useState(false);
    const [mensagem, setMensagem] = useState("");
    const [ehErro, setEhErro] = useState(false);

    const emailValido = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleCadastrar = async () => {
        const nome = usuario.nome.trim();
        const email = usuario.email.trim();
        const telefone = usuario.telefone.trim();

        setMensagem("");
        setEhErro(false);

        if (!nome) {
            setEhErro(true);
            setMensagem("Informe seu nome.");
            return;
        }
        if (!emailValido(email)) {
            setEhErro(true);
            setMensagem("Informe um e-mail válido.");
            return;
        }
        if (usuario.senha.length < 6) {
            setEhErro(true);
            setMensagem("A senha deve ter pelo menos 6 caracteres.");
            return;
        }
        if (!telefone) {
            setEhErro(true);
            setMensagem("Informe seu telefone.");
            return;
        }

        setLoading(true);
        try {
            await cadastrarEmailSenha(nome, email, usuario.senha, telefone);
            setEhErro(false);
            setMensagem("Cadastro realizado. Confirme seu e-mail antes de entrar.");
        } catch (e) {
            setEhErro(true);
            setMensagem(traduzirErro(e));
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Card>
                <Card.Title title="Cadastro" />
                <Card.Content>
                    <TextInput
                        label="Nome"
                        value={usuario.nome}
                        onChangeText={(texto) => setUsuario({ ...usuario, nome: texto })}
                        mode="outlined"
                        style={styles.input}
                    />
                    <TextInput
                        label="E-mail"
                        value={usuario.email}
                        onChangeText={(texto) => setUsuario({ ...usuario, email: texto })}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        mode="outlined"
                        style={styles.input}
                    />
                    <TextInput
                        label="Senha"
                        value={usuario.senha}
                        onChangeText={(texto) => setUsuario({ ...usuario, senha: texto })}
                        secureTextEntry
                        mode="outlined"
                        style={styles.input}
                    />
                    <TextInput
                        label="Telefone"
                        value={usuario.telefone}
                        onChangeText={(texto) => setUsuario({ ...usuario, telefone: texto })}
                        keyboardType="phone-pad"
                        mode="outlined"
                        style={styles.input}
                    />
                    {!!mensagem && (
                        <HelperText type={ehErro ? "error" : "info"}>{mensagem}</HelperText>
                    )}
                    <Button
                        mode="contained"
                        onPress={handleCadastrar}
                        loading={loading}
                        style={styles.btn}
                    >
                        Salvar Cadastro
                    </Button>
                    <Button
                        onPress={() => navigation.navigate("PageLogin")}
                        disabled={loading}
                        style={styles.btn}
                    >
                        Voltar ao Login
                    </Button>
                </Card.Content>
            </Card>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, justifyContent: "center", padding: 16 },
    input: { marginBottom: 12 },
    btn: { marginTop: 6 },
});