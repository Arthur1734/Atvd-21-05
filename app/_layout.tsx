import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { loadInitialTasks } from '../src/store/useTaskStore';

export default function RootLayout() {
  useEffect(() => {
    loadInitialTasks();
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="task/[id]"
        options={{
          headerShown: true,
          title: 'Detalhes da Tarefa',
          headerTintColor: '#1E88E5',
        }}
      />
    </Stack>
  );
}
