import { NotifierFactory } from "./clases/NotifierFactory";
import { Channel } from "./interfaces/channel";

export async function runFactory() {
	console.log("\n=== FACTORY: Crear notificaciones (Email/SMS/WhatsApp) ===");
	const casos: { channel: Channel; to: string; message: string }[] = [
		{ channel: "email", to: "ana@mail.com", message: "Recordatorio de clase a las 10:00." },
		{ channel: "sms", to: "+5493700000000", message: "Tu nota de clase ya está disponible." },
		{ channel: "whatsapp", to: "+5493700000000", message: "Se reprogramó la clase para mañana 9:00." },
	];
	for (const { channel, to, message } of casos) {
		try {
			const notifier = NotifierFactory.create(channel);
			let canal = channel === "email" ? "Email" : channel === "sms" ? "SMS" : "WhatsApp";
			console.log(`[${canal}] A: ${to} — ${message}`);
		} catch (e) {
			if (e instanceof Error) {
				console.error(`Error enviando por ${channel}:`, e.message);
			} else {
				console.error(`Error enviando por ${channel}:`, e);
			}
		}
	}
}
