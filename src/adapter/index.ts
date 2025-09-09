
import { FetchAdapter } from "./clases/FetchAdapter";
import { AxiosAdapter } from "./clases/AxiosAdapter";
import { SimpleHttpClient } from "./clases/SimpleHttpClient";

export async function runAdapter() {
	console.log("\n=== ADAPTER: Fetch ↔ Axios ===");
	const url = "https://jsonplaceholder.typicode.com/todos/1";
	const fetchAdapter = new FetchAdapter();
	const axiosAdapter = new AxiosAdapter();
	const client = new SimpleHttpClient(fetchAdapter);

	const data1 = await client.get<any>(url);
	console.log(`Con fetch: { userId: ${data1.userId}, id: ${data1.id}, title: '${data1.title}', completed: ${data1.completed} }`);

	client.setAdapter(axiosAdapter);
	const data2 = await client.get<any>(url);
	console.log(`Con axios: { userId: ${data2.userId}, id: ${data2.id}, title: '${data2.title}', completed: ${data2.completed} }`);
}
