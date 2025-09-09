"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Profesor = void 0;
class Profesor {
    constructor(nombre) {
        this.alumnos = [];
        this.nombre = nombre;
    }
    subscribe(subscriber) {
        this.alumnos.push(subscriber);
    }
    unsubscribe(subscriber) {
        this.alumnos = this.alumnos.filter(a => a !== subscriber);
    }
    publish(task) {
        console.log(`[Profesor] Publicó: ${task}`);
        this.alumnos.forEach(alumno => alumno.update(task));
    }
}
exports.Profesor = Profesor;
