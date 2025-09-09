"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runObserver = runObserver;
const Profesor_1 = require("./clases/Profesor");
const Student_1 = require("./clases/Student");
async function runObserver() {
    console.log("=== OBSERVER: Profesor → Alumnos ===");
    const profe = new Profesor_1.Profesor("Profesor");
    const alumno1 = new Student_1.Student("Ana");
    const alumno2 = new Student_1.Student("Luis");
    profe.subscribe(alumno1);
    profe.subscribe(alumno2);
    profe.publish("TP1: Algoritmos — entrega viernes 18:00.");
    profe.unsubscribe(alumno2);
    profe.publish("TP2: Patrones — entrega martes 18:00.");
}
