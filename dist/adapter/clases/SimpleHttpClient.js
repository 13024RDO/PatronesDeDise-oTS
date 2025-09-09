"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimpleHttpClient = void 0;
class SimpleHttpClient {
    constructor(adapter) {
        this.adapter = adapter;
    }
    setAdapter(adapter) {
        this.adapter = adapter;
    }
    async get(url) {
        return this.adapter.get(url);
    }
}
exports.SimpleHttpClient = SimpleHttpClient;
