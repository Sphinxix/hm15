
import * as fs from 'fs';
import * as path from 'path';

export type DatabaseShape = Record<string, unknown[]>;

export class StorageManager {
  private readonly filePath: string;

  public constructor(filePath: string) {
    this.filePath = path.resolve(filePath);
    this.ensureFileExists();
  }

  private ensureFileExists(): void {
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify({}, null, 2), 'utf-8');
    }
  }

  public read(): DatabaseShape {
    this.ensureFileExists();

    const raw = fs.readFileSync(this.filePath, 'utf-8');

    if (!raw.trim()) {
      return {};
    }

    return JSON.parse(raw) as DatabaseShape;
  }

  public write(data: DatabaseShape): void {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
  }
}