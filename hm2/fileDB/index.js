
const fs = require('fs');
const path = require('path');

const DB_FILE_PATH = path.join(__dirname, 'storage.json');

const schemas = {};

function ensureStorageFile() {
  if (!fs.existsSync(DB_FILE_PATH)) {
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify({}, null, 2));
  }
}

function readStorage() {
  ensureStorageFile();

  const raw = fs.readFileSync(DB_FILE_PATH, 'utf-8');

  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function writeStorage(data) {
  fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2));
}

function cloneValue(value) {
  return JSON.parse(JSON.stringify(value));
}

function isValidType(value, type) {
  if (type === Number) {
    return typeof value === 'number' && !Number.isNaN(value);
  }

  if (type === String) {
    return typeof value === 'string';
  }

  if (type === Boolean) {
    return typeof value === 'boolean';
  }

  if (type === Date) {
    return value instanceof Date || typeof value === 'string';
  }

  return true;
}

function normalizeValue(value, type) {
  if (type === Date) {
    if (value instanceof Date) {
      return value.toISOString();
    }

    return new Date(value).toISOString();
  }

  return value;
}

function validateBySchema(schema, data, { partial = false } = {}) {
  Object.entries(schema).forEach(([field, fieldType]) => {
    const hasField = Object.prototype.hasOwnProperty.call(data, field);

    if (!partial && !hasField) {
      throw new Error(`Field "${field}" is required`);
    }

    if (hasField && !isValidType(data[field], fieldType)) {
      throw new Error(`Field "${field}" has invalid type`);
    }
  });

  Object.keys(data).forEach((field) => {
    if (!schema[field]) {
      throw new Error(`Field "${field}" is not allowed by schema`);
    }
  });
}

function getNextId(records) {
  if (records.length === 0) {
    return 1;
  }

  return Math.max(...records.map((item) => item.id)) + 1;
}

function registerSchema(tableName, schema) {
  if (!tableName || typeof tableName !== 'string') {
    throw new Error('Table name must be a non-empty string');
  }

  if (!schema || typeof schema !== 'object') {
    throw new Error('Schema must be an object');
  }

  schemas[tableName] = schema;

  const db = readStorage();

  if (!db[tableName]) {
    db[tableName] = [];
    writeStorage(db);
  }
}

function getTable(tableName) {
  const schema = schemas[tableName];

  if (!schema) {
    throw new Error(`Schema for table "${tableName}" is not registered`);
  }

  function getRecords() {
    const db = readStorage();

    if (!db[tableName]) {
      db[tableName] = [];
      writeStorage(db);
    }

    return db[tableName];
  }

  function saveRecords(records) {
    const db = readStorage();
    db[tableName] = records;
    writeStorage(db);
  }

  return {
    getAll() {
      return cloneValue(getRecords());
    },

    getById(id) {
      const record = getRecords().find((item) => item.id === id);

      return record ? cloneValue(record) : null;
    },

    create(data) {
      const createData = { ...data };

      if (!createData.createDate && schema.createDate === Date) {
        createData.createDate = new Date();
      }

      const validationSchema = { ...schema };
      delete validationSchema.id;

      validateBySchema(validationSchema, createData);

      const records = getRecords();
      const newRecord = {};

      Object.entries(schema).forEach(([field, fieldType]) => {
        if (field === 'id') {
          newRecord.id = getNextId(records);
          return;
        }

        newRecord[field] = normalizeValue(createData[field], fieldType);
      });

      records.push(newRecord);
      saveRecords(records);

      return cloneValue(newRecord);
    },

    update(id, patchData) {
      if (!patchData || typeof patchData !== 'object') {
        throw new Error('Patch data must be an object');
      }

      if (Object.prototype.hasOwnProperty.call(patchData, 'id')) {
        throw new Error('Field "id" cannot be updated');
      }

      validateBySchema(schema, patchData, { partial: true });

      const records = getRecords();
      const recordIndex = records.findIndex((item) => item.id === id);

      if (recordIndex === -1) {
        return null;
      }

      const currentRecord = records[recordIndex];
      const updatedRecord = { ...currentRecord };

      Object.entries(patchData).forEach(([field, value]) => {
        updatedRecord[field] = normalizeValue(value, schema[field]);
      });

      records[recordIndex] = updatedRecord;
      saveRecords(records);

      return cloneValue(updatedRecord);
    },

    delete(id) {
      const records = getRecords();
      const recordIndex = records.findIndex((item) => item.id === id);

      if (recordIndex === -1) {
        return null;
      }

      records.splice(recordIndex, 1);
      saveRecords(records);

      return id;
    },
  };
}

module.exports = {
  registerSchema,
  getTable,
};