"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WhatsappNotifier = void 0;
class WhatsappNotifier {
    send(to, message) {
        if (!/^\+?\d{10,15}$/.test(to)) {
            throw new Error("Número WhatsApp inválido");
        }
        console.log(`Enviando WhatsApp a ${to}: ${message}`);
    }
}
exports.WhatsappNotifier = WhatsappNotifier;
