import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendEmailVerification,
    sendPasswordResetEmail,
    signOut,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../../firebase-init";
import { Usuario, usuarioConverter } from "../models/Usuario";

export function useAuthService() {
    const getUsuarioRef = (uid) =>
        doc(db, "Usuarios", uid).withConverter(usuarioConverter);

    async function cadastrarEmailSenha(nome, email, senha, telefone) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
        const { user } = userCredential;

        const novoUsuario = new Usuario({
            id: user.uid,
            uid: user.uid,
            nome,
            email: user.email,
            telefone,
        });

        await setDoc(getUsuarioRef(user.uid), novoUsuario);
        await sendEmailVerification(user);
        await signOut(auth);

        return novoUsuario;
    }

    async function loginEmailSenha(email, senha) {
        const userCredential = await signInWithEmailAndPassword(auth, email, senha);

        if (!userCredential.user.emailVerified) {
            await signOut(auth);
            throw new Error("Verificação de e-mail pendente.");
        }

        const snap = await getDoc(getUsuarioRef(userCredential.user.uid));
        return snap.exists() ? snap.data() : null;
    }

    async function recuperarSenha(email) {
        await sendPasswordResetEmail(auth, email);
    }

    async function buscarUsuarioAtual() {
        const uid = auth.currentUser?.uid;
        if (!uid) return null;
        const snap = await getDoc(getUsuarioRef(uid));
        return snap.exists() ? snap.data() : null;
    }

    return {
        cadastrarEmailSenha,
        loginEmailSenha,
        recuperarSenha,
        buscarUsuarioAtual,
    };
}