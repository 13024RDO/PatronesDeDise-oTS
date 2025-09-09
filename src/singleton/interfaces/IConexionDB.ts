export interface IConexionDB {
	host: string;
	puerto: number;
	usuario: string;
	conectar(): void;
	desconectar(): void;
	isConnected(): boolean;
}
