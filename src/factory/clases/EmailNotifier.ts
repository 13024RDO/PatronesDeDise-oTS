import { INotifier } from "../interfaces/INotifier";

export class EmailNotifier implements INotifier {
	send(to: string, message: string): void {
		if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) {
			throw new Error("Email inválido");
		}
		console.log(`Enviando EMAIL a ${to}: ${message}`);
	}
}
