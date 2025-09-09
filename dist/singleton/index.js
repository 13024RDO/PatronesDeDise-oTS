"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runSingleton = runSingleton;
const Conexion_1 = require("./clases/Conexion");
async function runSingleton() {
    console.log("\n=== SINGLETON: ConexionDB de Inventario ===");
    const db1 = Conexion_1.ConexionDB.getInstance("localhost", 5432, "inventario_user");
    db1.conectar();
    const db2 = Conexion_1.ConexionDB.getInstance("otrohost", 1234, "otro");
    db2.conectar();
    console.log("DB ya está conectada (Singleton).");
    db1.desconectar();
    console.log("DB ya está desconectada.");
}
