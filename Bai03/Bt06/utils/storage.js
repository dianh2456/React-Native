import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@graffiti_notes_data';

let queue = Promise.resolve();

export function saveData(data) {
  const value = JSON.stringify(data);

  queue = queue.catch(() => {}).then(() =>
    AsyncStorage.setItem(KEY, value)
  );

  return queue;
}

export async function loadData() {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : null;
}