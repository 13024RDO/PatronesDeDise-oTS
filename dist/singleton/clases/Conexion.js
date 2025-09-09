"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConexionDB = void 0;
class ConexionDB {
    constructor(host, puerto, usuario) {
        this.conectado = false;
        this.host = host;
        this.puerto = puerto;
        this.usuario = usuario;
    }
    static getInstance(host = "localhost", puerto = 3306, usuario = "admin") {
        if (!ConexionDB.instancia) {
            ConexionDB.instancia = new ConexionDB(host, puerto, usuario);
        }
        return ConexionDB.instancia;
    }
    conectar() {
        if (!this.conectado) {
            this.conectado = true;
            console.log(`Conectado a DB -> ${this.usuario}@${this.host}:${this.puerto}`);
        }
    }
    desconectar() {
        if (this.conectado) {
            this.conectado = false;
            console.log("Desconectado de la DB.");
        }
    }
    isConnected() {
        return this.conectado;
    }
}
exports.ConexionDB = ConexionDB;
