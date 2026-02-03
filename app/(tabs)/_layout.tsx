import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#0984E3', headerStyle: { backgroundColor: '#f8f9fa' } }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'แสดงผล', tabBarIcon: ({ color }) => <Ionicons name="list" size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="add"
        options={{ title: 'เพิ่มข้อมูล', tabBarIcon: ({ color }) => <Ionicons name="add-circle" size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="manage"
        options={{ title: 'ลบข้อมูล', tabBarIcon: ({ color }) => <Ionicons name="settings" size={24} color={color} /> }}
      />
    </Tabs>
  );
}