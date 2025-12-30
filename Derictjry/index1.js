const fs = require("fs").promises;   // асинхронные методы
const fsSync = require("fs");        // синхронные методы
const path = require("path");

// a) Асинхронные функции (лямбды)
const writeJson = async (filePath, data) =>
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");

const readJson = async (filePath) =>
  JSON.parse(await fs.readFile(filePath, "utf-8"));

const updateJson = async (filePath, newData) =>
  await fs.writeFile(filePath, JSON.stringify(newData, null, 2), "utf-8");

const clearFile = async (filePath) =>
  await fs.writeFile(filePath, "", "utf-8");

const cleanFile = async (filePath) => {
  let content = await fs.readFile(filePath, "utf-8");
  content = content.replace(/[0-9]/g, "").toLowerCase();
  await fs.writeFile(filePath, content, "utf-8");
};

const copyFile = async (src, dest) => await fs.copyFile(src, dest);

const createFolder = async (folderPath) =>
  await fs.mkdir(folderPath, { recursive: true });

const deleteFolder = async (folderPath) =>
  await fs.rm(folderPath, { recursive: true, force: true });

const listProjectFiles = async (baseDir) => {
  const exclude = ["node_modules", ".git"];
  const walk = async (dir) => {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    let files = [];
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (exclude.includes(entry.name)) continue;
      if (entry.isDirectory()) {
        files = files.concat(await walk(fullPath));
      } else {
        files.push(fullPath);
      }
    }
    return files;
  };
  return await walk(baseDir);
};

const clearProject = async (baseDir) => {
  const exclude = ["node_modules", ".git"];
  const walk = async (dir) => {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (exclude.includes(entry.name)) continue;
      if (entry.isDirectory()) {
        await fs.rm(fullPath, { recursive: true, force: true });
      } else {
        await fs.unlink(fullPath);
      }
    }
  };
  await walk(baseDir);
};

// b) Синхронные функции (лямбды)
const writeJsonSync = (filePath, data) =>
  fsSync.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");

const readJsonSync = (filePath) =>
  JSON.parse(fsSync.readFileSync(filePath, "utf-8"));

const updateJsonSync = (filePath, newData) =>
  fsSync.writeFileSync(filePath, JSON.stringify(newData, null, 2), "utf-8");

const clearFileSync = (filePath) =>
  fsSync.writeFileSync(filePath, "", "utf-8");

const cleanFileSync = (filePath) => {
  let content = fsSync.readFileSync(filePath, "utf-8");
  content = content.replace(/[0-9]/g, "").toLowerCase();
  fsSync.writeFileSync(filePath, content, "utf-8");
};

const copyFileSync = (src, dest) => fsSync.copyFileSync(src, dest);

const createFolderSync = (folderPath) =>
  fsSync.mkdirSync(folderPath, { recursive: true });

const deleteFolderSync = (folderPath) =>
  fsSync.rmSync(folderPath, { recursive: true, force: true });

const listProjectFilesSync = (baseDir) => {
  const exclude = ["node_modules", ".git"];
  const walk = (dir) => {
    const entries = fsSync.readdirSync(dir, { withFileTypes: true });
    let files = [];
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (exclude.includes(entry.name)) continue;
      if (entry.isDirectory()) {
        files = files.concat(walk(fullPath));
      } else {
        files.push(fullPath);
      }
    }
    return files;
  };
  return walk(baseDir);
};

const clearProjectSync = (baseDir) => {
  const exclude = ["node_modules", ".git"];
  const walk = (dir) => {
    const entries = fsSync.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (exclude.includes(entry.name)) continue;
      if (entry.isDirectory()) {
        fsSync.rmSync(fullPath, { recursive: true, force: true });
      } else {
        fsSync.unlinkSync(fullPath);
      }
    }
  };
  walk(baseDir);
};
