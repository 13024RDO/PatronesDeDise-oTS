
import { Profesor } from "./clases/Profesor";
import { Student } from "./clases/Student";

export async function runObserver() {
	console.log("=== OBSERVER: Profesor → Alumnos ===");
	const profe = new Profesor("Profesor");
	const alumno1 = new Student("Ana");
	const alumno2 = new Student("Luis");

	profe.subscribe(alumno1);
	profe.subscribe(alumno2);

	profe.publish("TP1: Algoritmos — entrega viernes 18:00.");

	profe.unsubscribe(alumno2);

	profe.publish("TP2: Patrones — entrega martes 18:00.");

 
}
