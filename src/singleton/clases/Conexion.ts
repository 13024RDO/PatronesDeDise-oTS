import { IConexionDB } from "../interfaces/IConexionDB";

export class ConexionDB implements IConexionDB {
	private static instancia: ConexionDB;
	public host: string;
	public puerto: number;
	public usuario: string;
	private conectado: boolean = false;

	private constructor(host: string, puerto: number, usuario: string) {
		this.host = host;
		this.puerto = puerto;
		this.usuario = usuario;
	}

	public static getInstance(host = "localhost", puerto = 3306, usuario = "admin"): ConexionDB {
		if (!ConexionDB.instancia) {
			ConexionDB.instancia = new ConexionDB(host, puerto, usuario);
		}
		return ConexionDB.instancia;
	}

	conectar(): void {
		if (!this.conectado) {
			this.conectado = true;
			console.log(`Conectado a DB -> ${this.usuario}@${this.host}:${this.puerto}`);
		}
	}

	desconectar(): void {
		if (this.conectado) {
			this.conectado = false;
			console.log("Desconectado de la DB.");
		}
	}

	isConnected(): boolean {
		return this.conectado;
	}
}
