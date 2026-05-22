import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface TaskItem {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string;
  priority?: 'alta' | 'media' | 'baixa';
}

export type FilterType = 'all' | 'completed' | 'pending';

interface TaskState {
  tasks: TaskItem[];
  filter: FilterType;
  loading: boolean;

  setTasks: (tasks: TaskItem[]) => void;
  toggleTask: (id: string) => void;
  setPriority: (id: string, priority: 'alta' | 'media' | 'baixa') => void;
  setFilter: (filter: FilterType) => void;
  setLoading: (loading: boolean) => void;
  addTask: (task: TaskItem) => void;
  removeTask: (id: string) => void;
}

const MOCK_TASKS: TaskItem[] = [
  { id: '1', title: 'Estudar React Native', completed: true, dueDate: '2026-04-01', priority: 'alta' },
  { id: '2', title: 'Fazer atividade de Mobile', completed: false, dueDate: '2026-04-15', priority: 'alta' },
  { id: '3', title: 'Revisar TypeScript', completed: true, dueDate: '2026-03-20', priority: 'media' },
  { id: '4', title: 'Configurar EAS Build', completed: false, dueDate: '2026-04-08', priority: 'media' },
  { id: '5', title: 'Publicar app na Play Store', completed: false, dueDate: '2026-05-01', priority: 'baixa' },
  { id: '6', title: 'Criar testes unitarios', completed: true, dueDate: '2026-03-28', priority: 'baixa' },
];

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      filter: 'all',
      loading: true,

      setTasks: (tasks) => set({ tasks }),

      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),

      setPriority: (id, priority) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, priority } : t
          ),
        })),

      setFilter: (filter) => set({ filter }),

      setLoading: (loading) => set({ loading }),

      addTask: (task) =>
        set((state) => ({ tasks: [...state.tasks, task] })),

      removeTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),
    }),
    {
      name: 'task-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ tasks: state.tasks }),
    }
  )
);

export const loadInitialTasks = () => {
  const { tasks, setTasks, setLoading } = useTaskStore.getState();
  if (tasks.length === 0) {
    setTimeout(() => {
      setTasks(MOCK_TASKS);
      setLoading(false);
    }, 1500);
  } else {
    setLoading(false);
  }
};

export const useFilteredTasks = () =>
  useTaskStore((state) => {
    const { tasks, filter } = state;
    if (filter === 'completed') return tasks.filter((t) => t.completed);
    if (filter === 'pending') return tasks.filter((t) => !t.completed);
    return tasks;
  });

export const useFilter = () => useTaskStore((state) => state.filter);
export const useSetFilter = () => useTaskStore((state) => state.setFilter);
export const useLoading = () => useTaskStore((state) => state.loading);
export const useTaskById = (id: string) =>
  useTaskStore((state) => state.tasks.find((t) => t.id === id));
