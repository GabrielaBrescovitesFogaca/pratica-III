import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Avatar, Button, Card, HelperText, List } from "react-native-paper";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase-init";
import { useAuthService } from "../services/useAuthService";

export default function PagePerfil() {
    const { buscarUsuarioAtual } = useAuthService();
    const [dadosUsuario, setDadosUsuario] = useState(null);
    const [loading, setLoading] = useState(false);
    const [erro, setErro] = useState("");

    const carregar = async () => {
        setErro("");
        setLoading(true);
        try {
            const res = await buscarUsuarioAtual();
            setDadosUsuario(res);
        } catch (e) {
            setErro(e?.message || "Erro ao carregar dados do perfil.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        carregar();
    }, []);

    const inicial = (dadosUsuario?.nome || auth.currentUser?.email || "U")
        .charAt(0)
        .toUpperCase();

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Card>
                <Card.Title
                    title={dadosUsuario?.nome || "Usuário"}
                    subtitle={dadosUsuario?.email || auth.currentUser?.email || ""}
                    left={(props) => <Avatar.Text {...props} label={inicial} />}
                />
                <Card.Content>
                    {!!erro && <HelperText type="error">{erro}</HelperText>}
                    <List.Section>
                        <List.Item
                            title="Nome"
                            description={dadosUsuario?.nome || ""}
                            left={(props) => <List.Icon {...props} icon="account" />}
                        />
                        <List.Item
                            title="E-mail"
                            description={dadosUsuario?.email || auth.currentUser?.email || ""}
                            left={(props) => <List.Icon {...props} icon="email" />}
                        />
                        <List.Item
                            title="Telefone"
                            description={dadosUsuario?.telefone || ""}
                            left={(props) => <List.Icon {...props} icon="phone" />}
                        />
                        <List.Item
                            title="UID"
                            description={dadosUsuario?.uid || auth.currentUser?.uid || ""}
                            left={(props) => <List.Icon {...props} icon="identifier" />}
                        />
                    </List.Section>
                </Card.Content>
                <Card.Actions>
                    <Button onPress={carregar} loading={loading} disabled={loading}>
                        Atualizar
                    </Button>
                    <Button mode="contained" onPress={() => signOut(auth)} disabled={loading}>
                        Sair
                    </Button>
                </Card.Actions>
            </Card>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, padding: 16 },
});