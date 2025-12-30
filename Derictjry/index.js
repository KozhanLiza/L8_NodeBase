require("dotenv").config();
const os = require("os");
const path = require("path");

// a) Лямбда, которая выводит основную информацию о ОС
const getOSInfo = () => ({
  platform: os.platform(),                                // платформа (win32, linux, darwin)
  freeMemory: (os.freemem() / 1024 ** 3).toFixed(2) + " GB", // свободная память
  homeDir: os.homedir(),                                  // главная директория
  hostname: os.hostname(),                                // имя компьютера
  networkInterfaces: os.networkInterfaces()               // интерфейсы сети
});

// b) Лямбда проверки свободной памяти > 4GB
const checkMemory = () => (os.freemem() / 1024 ** 3) > 4;

// c) Лямбда доступа по MODE
const runWithAccess = () => {
  const mode = process.env.MODE; // user || admin
  mode === "admin"
    ? (console.log("Доступ разрешён. Информация об ОС:"), console.log(getOSInfo()))
    : console.log("Доступ запрещён. Установите MODE=admin в .env");
};

// Запуск
console.log("Проверка памяти > 4GB:", checkMemory());
runWithAccess();
