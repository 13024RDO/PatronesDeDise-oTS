import type { ISubscriber } from "../interfaces/ISubscriber";
import type { IPublisher } from "../interfaces/IPublisher";

export class Profesor implements IPublisher {
	private alumnos: ISubscriber[] = [];
	private nombre: string;

	constructor(nombre: string) {
		this.nombre = nombre;
	}

	subscribe(subscriber: ISubscriber): void {
		this.alumnos.push(subscriber);
	}

	unsubscribe(subscriber: ISubscriber): void {
		this.alumnos = this.alumnos.filter(a => a !== subscriber);
	}

	publish(task: string): void {
		console.log(`[Profesor] Publicó: ${task}`);
		this.alumnos.forEach(alumno => alumno.update(task));
	}
}
