
import { FileDB } from './fileDB';
import { NewsPost, NewsPostCreateData, NewsPostUpdateData } from './models/NewsPost';

const fileDB = new FileDB('./db.json');

fileDB.registerTable<NewsPost, NewsPostCreateData, NewsPostUpdateData>('newspost');

const newspostTable = fileDB.getTable<NewsPost, NewsPostCreateData, NewsPostUpdateData>('newspost');

const createdNewspost = newspostTable.create({
  title: 'У зоопарку Чернігова лисичка народила лисеня',
  text: "В Чернігівському зоопарку сталася чудова подія! Лисичка на ім'я Руда народила чудове лисенятко!",
  createDate: new Date().toISOString(),
});

console.log('Created:', createdNewspost);

const newsposts = newspostTable.getAll();
console.log('All:', newsposts);

const newspost = newspostTable.getById(createdNewspost.id);
console.log('By id:', newspost);

const updatedNewspost = newspostTable.update(createdNewspost.id, {
  title: 'Маленька лисичка',
});

console.log('Updated:', updatedNewspost);

const deletedId = newspostTable.delete(createdNewspost.id);
console.log('Deleted id:', deletedId);

console.log('After delete:', newspostTable.getAll());