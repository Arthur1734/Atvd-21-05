import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  Modal,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { globalStyles, colors } from '../../src/styles/globalStyles';
import TaskList from '../../src/components/TaskList';
import TaskFilter from '../../src/components/TaskFilter';
import { useLoading, useTaskStore, TaskItem } from '../../src/store/useTaskStore';

export default function TasksScreen() {
  const loading = useLoading();
  const setPriority = useTaskStore((s) => s.setPriority);
  const router = useRouter();

  const [priorityModalVisible, setPriorityModalVisible] = useState(false);
  const [selectedTask, setSelectedTask] = useState<TaskItem | null>(null);
  const [selectedPriority, setSelectedPriority] = useState<'alta' | 'media' | 'baixa' | null>(null);

  const handleTaskPress = (task: TaskItem) => {
    setSelectedTask(task);
    setSelectedPriority(task.priority || null);
    setPriorityModalVisible(true);
  };

  const handlePrioritySelect = (priority: 'alta' | 'media' | 'baixa') => {
    setSelectedPriority(priority);
    if (selectedTask) {
      setPriority(selectedTask.id, priority);
    }
  };

  const handleViewDetails = () => {
    if (selectedTask) {
      setPriorityModalVisible(false);
      router.push(`/task/${selectedTask.id}`);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Image
        source={require('../../assets/icon.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={globalStyles.title}>Minhas Tarefas</Text>

      <TaskFilter />

      {loading ? (
        <ActivityIndicator size="large" color={colors.primaryColor} style={styles.loader} />
      ) : (
        <TaskList onTaskPress={handleTaskPress} />
      )}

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

            <TouchableOpacity style={styles.detailsButton} onPress={handleViewDetails}>
              <Text style={styles.detailsButtonText}>Ver Detalhes</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeModalButton}
              onPress={() => setPriorityModalVisible(false)}
            >
              <Text style={styles.closeModalText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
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
  detailsButton: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 30,
    backgroundColor: '#1E88E5',
    borderRadius: 8,
  },
  detailsButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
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
