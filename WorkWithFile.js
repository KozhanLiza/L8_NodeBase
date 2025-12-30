const fs = require("fs");
const path = require("path");

// Чтение файла
const readFile = (filePath) => fs.readFileSync(filePath, "utf-8");

// Запись файла
const writeFile = (filePath, content) =>
  fs.writeFileSync(filePath, content, "utf-8");

// Удаление файла
const deleteFile = (filePath) => fs.unlinkSync(filePath);

// Создание директории
const createDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

// Удаление директории
const deleteDir = (dirPath) => {
  if (fs.existsSync(dirPath)) {
    fs.rmSync(dirPath, { recursive: true, force: true });
  }
};

// Чтение содержимого директории
const readDir = (dirPath) => fs.readdirSync(dirPath);

// Создание группы директорий
const createDirsGroup = (basePath, dirs) =>
  dirs.forEach((dir) => createDir(path.join(basePath, dir)));

// Создание группы файлов
const createFilesGroup = (basePath, files) =>
  files.forEach((file) => writeFile(path.join(basePath, file), ""));

module.exports = {
  readFile,
  writeFile,
  deleteFile,
  createDir,
  deleteDir,
  readDir,
  createDirsGroup,
  createFilesGroup,
};
