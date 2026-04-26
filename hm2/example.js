
const fileDB = require('./fileDB');

const newspostSchema = {
  id: Number,
  title: String,
  text: String,
  createDate: Date,
};

fileDB.registerSchema('newspost', newspostSchema);

const newspostTable = fileDB.getTable('newspost');

const createdNewspost = newspostTable.create({
  title: 'У зоопарку Чернігова лисичка народила лисеня',
  text: "В Чернігівському зоопарку сталася чудова подія! Лисичка на ім'я Руда народила чудове лисенятко!",
});

console.log('Created:', createdNewspost);

const allPosts = newspostTable.getAll();
console.log('All:', allPosts);

const onePost = newspostTable.getById(createdNewspost.id);
console.log('By id:', onePost);

const updatedPost = newspostTable.update(createdNewspost.id, {
  title: 'Маленька лисичка',
});
console.log('Updated:', updatedPost);

const deletedId = newspostTable.delete(createdNewspost.id);
console.log('Deleted id:', deletedId);

console.log('After delete:', newspostTable.getAll());