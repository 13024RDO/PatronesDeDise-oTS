"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailNotifier = void 0;
class EmailNotifier {
    send(to, message) {
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) {
            throw new Error("Email inválido");
        }
        console.log(`Enviando EMAIL a ${to}: ${message}`);
    }
}
exports.EmailNotifier = EmailNotifier;
