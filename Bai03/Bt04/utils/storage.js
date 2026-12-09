import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@aurora_student_profile';

export async function saveProfile(profile) {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(profile)
  );
}

export async function loadProfile() {
  const data = await AsyncStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : null;
}

export async function removeProfile() {
  await AsyncStorage.removeItem(STORAGE_KEY);
}