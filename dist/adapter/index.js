"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runAdapter = runAdapter;
const FetchAdapter_1 = require("./clases/FetchAdapter");
const AxiosAdapter_1 = require("./clases/AxiosAdapter");
const SimpleHttpClient_1 = require("./clases/SimpleHttpClient");
async function runAdapter() {
    console.log("\n=== ADAPTER: Fetch ↔ Axios ===");
    const url = "https://jsonplaceholder.typicode.com/todos/1";
    const fetchAdapter = new FetchAdapter_1.FetchAdapter();
    const axiosAdapter = new AxiosAdapter_1.AxiosAdapter();
    const client = new SimpleHttpClient_1.SimpleHttpClient(fetchAdapter);
    const data1 = await client.get(url);
    console.log(`Con fetch: { userId: ${data1.userId}, id: ${data1.id}, title: '${data1.title}', completed: ${data1.completed} }`);
    client.setAdapter(axiosAdapter);
    const data2 = await client.get(url);
    console.log(`Con axios: { userId: ${data2.userId}, id: ${data2.id}, title: '${data2.title}', completed: ${data2.completed} }`);
}
