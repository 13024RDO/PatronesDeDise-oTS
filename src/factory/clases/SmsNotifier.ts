import { INotifier } from "../interfaces/INotifier";

export class SmsNotifier implements INotifier {
	send(to: string, message: string): void {
		if (!/^\+?\d{10,15}$/.test(to)) {
			throw new Error("Número SMS inválido");
		}
		console.log(`Enviando SMS a ${to}: ${message}`);
	}
}
