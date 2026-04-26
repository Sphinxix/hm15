
import { StorageManager, DatabaseShape } from './StorageManager';

type WithId = {
  id: number;
};

export class Table<
  T extends WithId,
  TCreate extends Partial<Omit<T, 'id'>>,
  TUpdate extends Partial<Omit<T, 'id'>>
> {
  private readonly tableName: string;
  private readonly storageManager: StorageManager;

  public constructor(tableName: string, storageManager: StorageManager) {
    this.tableName = tableName;
    this.storageManager = storageManager;
    this.ensureTableExists();
  }

  private ensureTableExists(): void {
    const db = this.storageManager.read();

    if (!db[this.tableName]) {
      db[this.tableName] = [];
      this.storageManager.write(db);
    }
  }

  private readTable(): T[] {
    const db = this.storageManager.read();
    return (db[this.tableName] as T[]) || [];
  }

  private writeTable(records: T[]): void {
    const db: DatabaseShape = this.storageManager.read();
    db[this.tableName] = records;
    this.storageManager.write(db);
  }

  private getNextId(records: T[]): number {
    if (records.length === 0) {
      return 1;
    }

    return Math.max(...records.map((item) => item.id)) + 1;
  }

  public getAll(): T[] {
    return [...this.readTable()];
  }

  public getById(id: number): T | null {
    const record = this.readTable().find((item) => item.id === id);
    return record ?? null;
  }

  public create(data: TCreate): T {
    const records = this.readTable();

    const rawRecord = {
      ...data,
      id: this.getNextId(records),
    };

    const newRecord = rawRecord as unknown as T & { createDate?: string };

    if ('createDate' in newRecord && !newRecord.createDate) {
      newRecord.createDate = new Date().toISOString();
    }

    records.push(newRecord as T);
    this.writeTable(records);

    return newRecord as T;
  }

  public update(id: number, patchData: TUpdate): T | null {
    const records = this.readTable();
    const recordIndex = records.findIndex((item) => item.id === id);

    if (recordIndex === -1) {
      return null;
    }

    const rawUpdatedRecord = {
      ...records[recordIndex],
      ...(patchData as unknown as Partial<T>),
      id,
    };

    const updatedRecord = rawUpdatedRecord as T;

    records[recordIndex] = updatedRecord;
    this.writeTable(records);

    return updatedRecord;
  }

  public delete(id: number): number | null {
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