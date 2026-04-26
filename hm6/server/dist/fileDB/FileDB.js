"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileDB = void 0;
const StorageManager_1 = require("./StorageManager");
const Table_1 = require("./Table");
class FileDB {
    constructor(filePath) {
        this.tables = new Map();
        this.storageManager = new StorageManager_1.StorageManager(filePath);
    }
    registerTable(tableName) {
        if (this.tables.has(tableName)) {
            throw new Error(`Table "${tableName}" is already registered`);
        }
        const table = new Table_1.Table(tableName, this.storageManager);
        this.tables.set(tableName, table);
    }
    getTable(tableName) {
        const table = this.tables.get(tableName);
        if (!table) {
            throw new Error(`Table "${tableName}" is not registered`);
        }
        return table;
    }
}
exports.FileDB = FileDB;
