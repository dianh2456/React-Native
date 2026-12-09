import * as FileSystem from 'expo-file-system/legacy';
import { CATEGORIES } from '../theme';

const getPath = (filename) => {
  if (!FileSystem.documentDirectory) {
    throw new Error('Thiết bị không hỗ trợ lưu tệp.');
  }

  return FileSystem.documentDirectory + filename;
};

export function validateNotes(data) {
  const valid =
    Array.isArray(data) &&
    data.every(
      (note) =>
        note &&
        typeof note.id === 'string' &&
        typeof note.title === 'string' &&
        note.title.trim().length > 0 &&
        typeof note.content === 'string' &&
        CATEGORIES.some(
          (item) => item.name === note.category
        ) &&
        typeof note.updatedAt === 'string' &&
        !isNaN(Date.parse(note.updatedAt))
    );

  if (!valid) {
    throw new Error('Dữ liệu JSON không hợp lệ.');
  }

  const ids = data.map((note) => note.id);

  if (new Set(ids).size !== ids.length) {
    throw new Error('Dữ liệu bị trùng mã ghi chú.');
  }

  return data;
}

async function readFile(filename) {
  const path = getPath(filename);
  const info = await FileSystem.getInfoAsync(path);

  if (!info.exists) {
    return null;
  }

  const text = await FileSystem.readAsStringAsync(path);

  return validateNotes(JSON.parse(text));
}

async function writeFile(filename, notes) {
  validateNotes(notes);

  await FileSystem.writeAsStringAsync(
    getPath(filename),
    JSON.stringify(notes, null, 2)
  );
}

export async function loadNotes() {
  const data = await readFile('notes.json');

  if (data === null) {
    await saveNotes([]);
    return [];
  }

  return data;
}

export async function saveNotes(notes) {
  await writeFile('notes.json', notes);
}

export async function backupNotes(notes) {
  await writeFile('backup.json', notes);
}

export async function restoreNotes() {
  const data = await readFile('backup.json');

  if (data === null) {
    throw new Error('Chưa có bản sao lưu.');
  }

  await saveNotes(data);

  return data;
}

export async function getBackupInfo() {
  const info = await FileSystem.getInfoAsync(
    getPath('backup.json')
  );

  if (!info.exists) {
    return null;
  }

  const data = await readFile('backup.json');

  return {
    count: data.length,
    size: info.size || 0,
    date: info.modificationTime
      ? new Date(
          info.modificationTime * 1000
        ).toLocaleString('vi-VN')
      : 'Không xác định',
  };
}