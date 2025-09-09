"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runFactory = runFactory;
const NotifierFactory_1 = require("./clases/NotifierFactory");
async function runFactory() {
    console.log("\n=== FACTORY: Crear notificaciones (Email/SMS/WhatsApp) ===");
    const casos = [
        { channel: "email", to: "ana@mail.com", message: "Recordatorio de clase a las 10:00." },
        { channel: "sms", to: "+5493700000000", message: "Tu nota de clase ya está disponible." },
        { channel: "whatsapp", to: "+5493700000000", message: "Se reprogramó la clase para mañana 9:00." },
    ];
    for (const { channel, to, message } of casos) {
        try {
            const notifier = NotifierFactory_1.NotifierFactory.create(channel);
            let canal = channel === "email" ? "Email" : channel === "sms" ? "SMS" : "WhatsApp";
            console.log(`[${canal}] A: ${to} — ${message}`);
        }
        catch (e) {
            if (e instanceof Error) {
                console.error(`Error enviando por ${channel}:`, e.message);
            }
            else {
                console.error(`Error enviando por ${channel}:`, e);
            }
        }
    }
}
