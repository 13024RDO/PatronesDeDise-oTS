import type { ISubscriber } from "../interfaces/ISubscriber";

export class Student implements ISubscriber {
	private nombre: string;

	constructor(nombre: string) {
		this.nombre = nombre;
	}

	update(task: string): void {
		console.log(`[Alumno ${this.nombre}] Nueva notificación: ${task}`);
	}
}
