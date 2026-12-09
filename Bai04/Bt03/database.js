import * as SQLite from 'expo-sqlite';

let dbPromise;

export function getDB() {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('neon_campus_v2.db');
  }
  return dbPromise;
}

export async function initDB() {
  const db = await getDB();

  await db.execAsync(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE COLLATE NOCASE
    );

    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_id INTEGER NOT NULL,
      code TEXT NOT NULL UNIQUE COLLATE NOCASE,
      fullname TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      score REAL NOT NULL CHECK(score BETWEEN 0 AND 10),
      FOREIGN KEY(class_id) REFERENCES classes(id)
      ON DELETE RESTRICT
    );
  `);

  const version = await db.getFirstAsync(
    'PRAGMA user_version'
  );

  if (version.user_version === 0) {
    await db.withTransactionAsync(async () => {
      const ids = [];

      for (const name of ['CNTT18A', 'CNTT18B', 'CNTT18C']) {
        await db.runAsync(
          'INSERT OR IGNORE INTO classes(name) VALUES (?)',
          name
        );

        const row = await db.getFirstAsync(
          'SELECT id FROM classes WHERE name = ?',
          name
        );

        ids.push(row.id);
      }

      const names = [
        'Nguyễn Lê Duy Anh',
        'Trần Gia Bảo',
        'Đoàn Mai Nhật Anh',
        'Phạm Gia Huy',
        'Võ Ngọc Linh',
        'Đặng Minh Quân',
        'Bùi Thanh Tâm',
        'Nguyễn Nhật Minh',
        'Trần Hải Nam',
        'Lê Bảo Châu',
        'Phan Anh Tuấn',
        'Ngô Khánh Vy',
        'Đỗ Minh Đức',
        'Vũ Hoàng Phúc',
        'Huỳnh Gia Bảo',
        'Nguyễn Thảo My',
        'Trịnh Quốc Huy',
        'Mai Thanh Trúc',
        'Lý Minh Khang',
        'Phạm Ngọc Hân'
      ];

      for (let i = 0; i < names.length; i++) {
        const code = `SV${String(i + 1).padStart(3, '0')}`;

        const score = i < 3
          ? [8.5, 8.0, 9.0][i]
          : Number((5 + ((i * 7) % 51) / 10).toFixed(1));

        await db.runAsync(
          `INSERT OR IGNORE INTO students
          (class_id, code, fullname, email, phone, score)
          VALUES (?, ?, ?, ?, ?, ?)`,
          ids[i % 3],
          code,
          names[i],
          `sv${i + 1}@example.com`,
          `090000${String(i + 1).padStart(4, '0')}`,
          score
        );
      }

      await db.execAsync('PRAGMA user_version = 1');
    });
  }
}

export async function getClasses() {
  const db = await getDB();

  return db.getAllAsync(`
    SELECT * FROM classes
    ORDER BY name COLLATE NOCASE
  `);
}

export async function saveClass(id, name) {
  const db = await getDB();

  const duplicate = await db.getFirstAsync(
    'SELECT id FROM classes WHERE name = ? AND id != ?',
    name,
    id || 0
  );

  if (duplicate) {
    throw new Error('Tên lớp đã tồn tại.');
  }

  if (id) {
    return db.runAsync(
      'UPDATE classes SET name = ? WHERE id = ?',
      name,
      id
    );
  }

  return db.runAsync(
    'INSERT INTO classes(name) VALUES (?)',
    name
  );
}

export async function deleteClass(id) {
  const db = await getDB();

  const result = await db.getFirstAsync(
    'SELECT COUNT(*) AS total FROM students WHERE class_id = ?',
    id
  );

  if (result.total > 0) {
    throw new Error('Không thể xóa lớp đang có sinh viên.');
  }

  return db.runAsync(
    'DELETE FROM classes WHERE id = ?',
    id
  );
}

export async function getStudents(
  keyword = '',
  classId = 0,
  sort = 'name'
) {
  const db = await getDB();

  const orders = {
    name: 's.fullname COLLATE NOCASE ASC',
    scoreDesc: 's.score DESC, s.fullname ASC',
    scoreAsc: 's.score ASC, s.fullname ASC'
  };

  const order = orders[sort] || orders.name;
  const search = `%${keyword.trim()}%`;

  return db.getAllAsync(
    `SELECT s.*, c.name AS class_name
     FROM students s
     INNER JOIN classes c ON s.class_id = c.id
     WHERE (s.code LIKE ? OR s.fullname LIKE ?)
     AND (? = 0 OR s.class_id = ?)
     ORDER BY ${order}`,
    search,
    search,
    classId,
    classId
  );
}

export async function saveStudent(student) {
  const db = await getDB();

  const duplicate = await db.getFirstAsync(
    `SELECT id FROM students
     WHERE code = ? AND id != ?`,
    student.code,
    student.id || 0
  );

  if (duplicate) {
    throw new Error('Mã sinh viên đã tồn tại.');
  }

  const params = [
    student.class_id,
    student.code,
    student.fullname,
    student.email,
    student.phone,
    student.score
  ];

  if (student.id) {
    return db.runAsync(
      `UPDATE students SET
       class_id = ?, code = ?, fullname = ?,
       email = ?, phone = ?, score = ?
       WHERE id = ?`,
      ...params,
      student.id
    );
  }

  return db.runAsync(
    `INSERT INTO students
     (class_id, code, fullname, email, phone, score)
     VALUES (?, ?, ?, ?, ?, ?)`,
    ...params
  );
}

export async function deleteStudent(id) {
  const db = await getDB();

  return db.runAsync(
    'DELETE FROM students WHERE id = ?',
    id
  );
}

export async function getStatistics() {
  const db = await getDB();

  return db.getAllAsync(`
    SELECT
      c.id,
      c.name,
      COUNT(s.id) AS total,
      COALESCE(AVG(s.score), 0) AS average
    FROM classes c
    LEFT JOIN students s ON c.id = s.class_id
    GROUP BY c.id, c.name
    ORDER BY c.name
  `);
}

export async function getOverview() {
  const db = await getDB();

  return db.getFirstAsync(`
    SELECT
      (SELECT COUNT(*) FROM classes) AS classes,
      COUNT(*) AS students,
      COALESCE(AVG(score), 0) AS average
    FROM students
  `);
}