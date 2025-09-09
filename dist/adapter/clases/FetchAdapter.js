"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FetchAdapter = void 0;
class FetchAdapter {
    async get(url) {
        const response = await fetch(url);
        if (!response.ok)
            throw new Error(`Fetch error: ${response.status}`);
        return response.json();
    }
}
exports.FetchAdapter = FetchAdapter;
