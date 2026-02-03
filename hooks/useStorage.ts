import AsyncStorage from '@react-native-async-storage/async-storage';
import { ItemData } from '../constants/types';

const STORAGE_KEY = '@final_project_data';

// ดึงข้อมูลทั้งหมด
export const getItems = async (): Promise<ItemData[]> => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// บันทึกข้อมูลใหม่ (ข้อ 1)
export const saveItem = async (newItem: ItemData) => {
  const current = await getItems();
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([...current, newItem]));
};

// ลบข้อมูลทีละชุด (ข้อ 2)
export const deleteItem = async (id: string) => {
  const current = await getItems();
  const filtered = current.filter(item => item.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return filtered;
};