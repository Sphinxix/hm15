
import { StorageManager } from './StorageManager';
import { Table } from './Table';

type WithId = {
  id: number;
};

export class FileDB {
  private readonly storageManager: StorageManager;
  private readonly tables: Map<string, Table<WithId, Partial<Omit<WithId, 'id'>>, Partial<Omit<WithId, 'id'>>>> = new Map();

  public constructor(filePath: string) {
    this.storageManager = new StorageManager(filePath);
  }

  public registerTable<
    T extends WithId,
    TCreate extends Partial<Omit<T, 'id'>>,
    TUpdate extends Partial<Omit<T, 'id'>>
  >(tableName: string): void {
    if (this.tables.has(tableName)) {
      throw new Error(`Table "${tableName}" is already registered`);
    }

    const table = new Table<T, TCreate, TUpdate>(tableName, this.storageManager);
    this.tables.set(tableName, table);
  }

  public getTable<
    T extends WithId,
    TCreate extends Partial<Omit<T, 'id'>>,
    TUpdate extends Partial<Omit<T, 'id'>>
  >(tableName: string): Table<T, TCreate, TUpdate> {
    const table = this.tables.get(tableName);

    if (!table) {
      throw new Error(`Table "${tableName}" is not registered`);
    }

    return table as unknown as Table<T, TCreate, TUpdate>;
  }
}