require("dotenv").config();
const fs = require("fs");
const path = require("path");
const os = require("os");

// Выводим переменные окружения
console.log("Имя:", process.env.NAME);
console.log("Фамилия:", process.env.SURNAME);
console.log("Группа:", process.env.GRUP_NUMBER);

// Пути
const dirPath = path.join(__dirname, "Directory");
const filePath = path.join(dirPath, "index2.js");

// Создаём папку при необходимости и файл
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath, { recursive: true });
}
fs.writeFileSync(filePath, "// файл создан", "utf-8");

// Проверка существования файла
fs.access(filePath, fs.constants.F_OK, (err) => {
  console.log(err ? "Файл не найден" : "Файл существует");
});
