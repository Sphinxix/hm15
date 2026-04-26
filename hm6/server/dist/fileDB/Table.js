"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Table = void 0;
class Table {
    constructor(tableName, storageManager) {
        this.tableName = tableName;
        this.storageManager = storageManager;
        this.ensureTableExists();
    }
    ensureTableExists() {
        const db = this.storageManager.read();
        if (!db[this.tableName]) {
            db[this.tableName] = [];
            this.storageManager.write(db);
        }
    }
    readTable() {
        const db = this.storageManager.read();
        return db[this.tableName] || [];
    }
    writeTable(records) {
        const db = this.storageManager.read();
        db[this.tableName] = records;
        this.storageManager.write(db);
    }
    getNextId(records) {
        if (records.length === 0) {
            return 1;
        }
        return Math.max(...records.map((item) => item.id)) + 1;
    }
    getAll() {
        return [...this.readTable()];
    }
    getById(id) {
        const record = this.readTable().find((item) => item.id === id);
        return record ?? null;
    }
    create(data) {
        const records = this.readTable();
        const rawRecord = {
            ...data,
            id: this.getNextId(records),
        };
        const newRecord = rawRecord;
        if ('createDate' in newRecord && !newRecord.createDate) {
            newRecord.createDate = new Date().toISOString();
        }
        records.push(newRecord);
        this.writeTable(records);
        return newRecord;
    }
    update(id, patchData) {
        const records = this.readTable();
        const recordIndex = records.findIndex((item) => item.id === id);
        if (recordIndex === -1) {
            return null;
        }
        const rawUpdatedRecord = {
            ...records[recordIndex],
            ...patchData,
            id,
        };
        const updatedRecord = rawUpdatedRecord;
        records[recordIndex] = updatedRecord;
        this.writeTable(records);
        return updatedRecord;
    }
    delete(id) {
        const records = this.readTable();
        const recordIndex = records.findIndex((item) => item.id === id);
        if (recordIndex === -1) {
            return null;
        }
        records.splice(recordIndex, 1);
        this.writeTable(records);
        return id;
    }
}
exports.Table = Table;
