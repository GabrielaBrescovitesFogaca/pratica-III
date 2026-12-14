import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Button, Card, HelperText, TextInput } from "react-native-paper";
import { useAuthService } from "../services/useAuthService";

function traduzirErro(e) {
    switch (e?.code) {
        case "auth/invalid-email":
            return "E-mail inválido. Digite um e-mail no formato nome@dominio.com.";
        case "auth/invalid-credential":
        case "auth/user-not-found":
        case "auth/wrong-password":
            return "E-mail ou senha incorretos.";
        case "auth/too-many-requests":
            return "Muitas tentativas. Aguarde um momento e tente novamente.";
        case "auth/network-request-failed":
            return "Erro de conexão. Verifique sua internet.";
        default:
            return e?.message || "Ocorreu um erro inesperado.";
    }
}

export default function PageLogin({ navigation }) {
    const { loginEmailSenha, recuperarSenha } = useAuthService();
    const [usuario, setUsuario] = useState({ email: "", senha: "" });
    const [loading, setLoading] = useState(false);
    const [mensagem, setMensagem] = useState("");
    const [ehErro, setEhErro] = useState(false);

    const emailValido = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleLogin = async () => {
        const email = usuario.email.trim();
        setMensagem("");
        setEhErro(false);

        if (!emailValido(email)) {
            setEhErro(true);
            setMensagem("Informe um e-mail válido.");
            return;
        }
        if (!usuario.senha) {
            setEhErro(true);
            setMensagem("Informe sua senha.");
            return;
        }

        setLoading(true);
        try {
            await loginEmailSenha(email, usuario.senha);
        } catch (e) {
            setEhErro(true);
            setMensagem(traduzirErro(e));
        } finally {
            setLoading(false);
        }
    };

    const handleRecuperar = async () => {
        const email = usuario.email.trim();
        setMensagem("");
        setEhErro(false);

        if (!emailValido(email)) {
            setEhErro(true);
            setMensagem("Informe um e-mail válido para recuperar a senha.");
            return;
        }

        setLoading(true);
        try {
            await recuperarSenha(email);
            setEhErro(false);
            setMensagem("E-mail de recuperação enviado.");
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
                <Card.Title title="Login" />
                <Card.Content>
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
                    {!!mensagem && (
                        <HelperText type={ehErro ? "error" : "info"}>{mensagem}</HelperText>
                    )}
                    <Button mode="contained" onPress={handleLogin} loading={loading} style={styles.btn}>
                        Entrar
                    </Button>
                    <Button onPress={handleRecuperar} disabled={loading} style={styles.btn}>
                        Recuperar Senha
                    </Button>
                    <Button
                        onPress={() => navigation.navigate("PageCadastro")}
                        disabled={loading}
                        style={styles.btn}
                    >
                        Cadastrar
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