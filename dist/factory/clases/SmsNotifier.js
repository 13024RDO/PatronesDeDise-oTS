"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmsNotifier = void 0;
class SmsNotifier {
    send(to, message) {
        if (!/^\+?\d{10,15}$/.test(to)) {
            throw new Error("Número SMS inválido");
        }
        console.log(`Enviando SMS a ${to}: ${message}`);
    }
}
exports.SmsNotifier = SmsNotifier;
