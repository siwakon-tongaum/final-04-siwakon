import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#0984E3', headerStyle: { backgroundColor: '#99c9ff' } }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'MY FAVORITE PLACE', tabBarIcon: ({ color }) => <Ionicons name="list" size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="add"
        options={{ title: 'Add Places', tabBarIcon: ({ color }) => <Ionicons name="add-circle" size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="manage"
        options={{ title: 'Delete Info', tabBarIcon: ({ color }) => <Ionicons name="settings" size={24} color={color} /> }}
      />
    </Tabs>
  );
}