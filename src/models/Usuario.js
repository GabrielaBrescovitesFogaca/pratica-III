export class Usuario {
    constructor({ id = null, uid = "", nome = "", email = "", telefone = "" } = {}) {
        this.id = id;
        this.uid = uid;
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
    }
}

export const usuarioConverter = {
    toFirestore(usuario) {
        return {
            uid: usuario.uid,
            nome: usuario.nome,
            email: usuario.email,
            telefone: usuario.telefone,
        };
    },

    fromFirestore(snapshot, options) {
        const data = snapshot.data(options) || {};
        return new Usuario({
            id: snapshot.id,
            uid: data.uid ?? snapshot.id,
            nome: data.nome ?? "",
            email: data.email ?? "",
            telefone: data.telefone ?? "",
        });
    },
};