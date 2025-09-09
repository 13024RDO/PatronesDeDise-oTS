"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotifierFactory = void 0;
const EmailNotifier_1 = require("./EmailNotifier");
const SmsNotifier_1 = require("./SmsNotifier");
const WhatsappNotifier_1 = require("./WhatsappNotifier");
class NotifierFactory {
    static create(channel) {
        switch (channel) {
            case "email":
                return new EmailNotifier_1.EmailNotifier();
            case "sms":
                return new SmsNotifier_1.SmsNotifier();
            case "whatsapp":
                return new WhatsappNotifier_1.WhatsappNotifier();
            default:
                throw new Error("Canal no soportado");
        }
    }
}
exports.NotifierFactory = NotifierFactory;
