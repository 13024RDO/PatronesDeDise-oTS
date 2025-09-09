"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const observer_1 = require("./observer");
const adapter_1 = require("./adapter");
const singleton_1 = require("./singleton");
const factory_1 = require("./factory");
(async () => {
    await (0, observer_1.runObserver)();
    await (0, adapter_1.runAdapter)();
    await (0, singleton_1.runSingleton)();
    await (0, factory_1.runFactory)();
})();
