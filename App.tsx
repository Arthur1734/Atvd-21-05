import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  Button,
  Modal,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native';
import { globalStyles, colors } from './src/styles/globalStyles';
import TaskList from './src/components/TaskList';
import TaskFilter, { FilterType } from './src/components/TaskFilter';
import AboutScreen from './src/components/AboutScreen';
import { TaskItem } from './src/components/Task';

const MOCK_TASKS: TaskItem[] = [
  { id: '1', title: 'Estudar React Native', completed: true, dueDate: '2026-04-01', priority: 'alta' },
  { id: '2', title: 'Fazer atividade de Mobile', completed: false, dueDate: '2026-04-15', priority: 'alta' },
  { id: '3', title: 'Revisar TypeScript', completed: true, dueDate: '2026-03-20', priority: 'media' },
  { id: '4', title: 'Configurar EAS Build', completed: false, dueDate: '2026-04-08', priority: 'media' },
  { id: '5', title: 'Publicar app na Play Store', completed: false, dueDate: '2026-05-01', priority: 'baixa' },
  { id: '6', title: 'Criar testes unitarios', completed: true, dueDate: '2026-03-28', priority: 'baixa' },
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [useLogo, setUseLogo] = useState(true);
  const [aboutVisible, setAboutVisible] = useState(false);
  const [priorityModalVisible, setPriorityModalVisible] = useState(false);
  const [selectedTask, setSelectedTask] = useState<TaskItem | null>(null);
  const [selectedPriority, setSelectedPriority] = useState<'alta' | 'media' | 'baixa' | null>(null);

  useEffect(() => {
    setTimeout(() => {
      setTasks(MOCK_TASKS);
      setLoading(false);
    }, 1500);
  }, []);

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  const handleTaskPress = (task: TaskItem) => {
    setSelectedTask(task);
    setSelectedPriority(task.priority || null);
    setPriorityModalVisible(true);
  };

  const handlePrioritySelect = (priority: 'alta' | 'media' | 'baixa') => {
    setSelectedPriority(priority);
    if (selectedTask) {
      setTasks((prev) =>
        prev.map((t) => (t.id === selectedTask.id ? { ...t, priority } : t))
      );
    }
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <StatusBar style="auto" />

      {useLogo ? (
        <Image
          source={require('./assets/icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      ) : (
        <Text style={globalStyles.title}>Gerenciador de Tarefas</Text>
      )}

      <Text style={globalStyles.title}>Minhas Tarefas</Text>

      <TaskFilter currentFilter={filter} onFilterChange={setFilter} />

      {loading ? (
        <ActivityIndicator size="large" color={colors.primaryColor} style={styles.loader} />
      ) : (
        <TaskList tasks={filteredTasks} onTaskPress={handleTaskPress} />
      )}

      <View style={styles.bottomButton}>
        <Button
          title="Sobre o App"
          onPress={() => setAboutVisible(true)}
          color={colors.primaryColor}
        />
      </View>

      {/* Modal About */}
      <Modal
        visible={aboutVisible}
        animationType="slide"
        onRequestClose={() => setAboutVisible(false)}
      >
        <AboutScreen onClose={() => setAboutVisible(false)} />
      </Modal>

      {/* Modal Prioridade */}
      <Modal
        visible={priorityModalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setPriorityModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Prioridade: {selectedTask?.title}
            </Text>

            {(['alta', 'media', 'baixa'] as const).map((p) => {
              const isSelected = selectedPriority === p;
              const bgColor =
                p === 'alta' ? colors.red : p === 'media' ? colors.yellow : colors.green;
              return (
                <TouchableOpacity
                  key={p}
                  style={[
                    styles.priorityButton,
                    {
                      backgroundColor: isSelected ? bgColor : colors.white,
                      borderColor: bgColor,
                    },
                  ]}
                  onPress={() => handlePrioritySelect(p)}
                >
                  <Text
                    style={[
                      styles.priorityButtonText,
                      { color: isSelected ? colors.white : colors.black },
                    ]}
                  >
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </Text>
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              style={styles.closeModalButton}
              onPress={() => setPriorityModalVisible(false)}
            >
              <Text style={styles.closeModalText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginBottom: 8,
    marginTop: 8,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
  },
  bottomButton: {
    marginTop: 12,
    marginBottom: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 24,
    width: '85%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  priorityButton: {
    width: '100%',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    marginBottom: 10,
  },
  priorityButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  closeModalButton: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 30,
    backgroundColor: colors.primaryColor,
    borderRadius: 8,
  },
  closeModalText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
