"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
class Student {
    constructor(nombre) {
        this.nombre = nombre;
    }
    update(task) {
        console.log(`[Alumno ${this.nombre}] Nueva notificación: ${task}`);
    }
}
exports.Student = Student;
