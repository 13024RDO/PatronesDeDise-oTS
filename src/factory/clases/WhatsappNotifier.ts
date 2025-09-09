import { INotifier } from "../interfaces/INotifier";

export class WhatsappNotifier implements INotifier {
	send(to: string, message: string): void {
		if (!/^\+?\d{10,15}$/.test(to)) {
			throw new Error("Número WhatsApp inválido");
		}
		console.log(`Enviando WhatsApp a ${to}: ${message}`);
	}
}
