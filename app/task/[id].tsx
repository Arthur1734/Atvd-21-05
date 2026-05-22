import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTaskById, useTaskStore } from '../../src/store/useTaskStore';
import { colors, fonts } from '../../src/styles/globalStyles';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = useTaskById(id);
  const toggleTask = useTaskStore((s) => s.toggleTask);
  const router = useRouter();

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.notFound}>Tarefa nao encontrada.</Text>
      </View>
    );
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isOverdue = task.dueDate ? new Date(task.dueDate) < today : false;

  const priorityColor =
    task.priority === 'alta'
      ? colors.red
      : task.priority === 'media'
      ? colors.yellow
      : colors.green;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.title}</Text>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Status:</Text>
        <Text style={[styles.value, { color: task.completed ? colors.green : colors.red }]}>
          {task.completed ? 'Concluida' : 'Pendente'}
        </Text>
      </View>

      {task.dueDate && (
        <View style={styles.infoRow}>
          <Text style={styles.label}>Prazo:</Text>
          <Text style={[styles.value, { color: isOverdue ? colors.red : colors.green }]}>
            {task.dueDate} {isOverdue ? '(Vencido)' : '(No prazo)'}
          </Text>
        </View>
      )}

      {task.priority && (
        <View style={styles.infoRow}>
          <Text style={styles.label}>Prioridade:</Text>
          <View style={[styles.priorityBadge, { backgroundColor: priorityColor }]}>
            <Text style={styles.priorityText}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </Text>
          </View>
        </View>
      )}

      <TouchableOpacity
        style={[
          styles.actionButton,
          { backgroundColor: task.completed ? colors.yellow : colors.green },
        ]}
        onPress={() => toggleTask(task.id)}
      >
        <Text style={styles.actionButtonText}>
          {task.completed ? 'Marcar como Pendente' : 'Marcar como Concluida'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primaryColor,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  label: {
    fontSize: fonts.baseFontSize,
    fontWeight: 'bold',
    color: colors.black,
    marginRight: 8,
  },
  value: {
    fontSize: fonts.baseFontSize,
  },
  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.white,
  },
  actionButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  actionButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
    backgroundColor: colors.primaryColor,
  },
  backButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  notFound: {
    fontSize: 18,
    color: '#999',
    textAlign: 'center',
    marginTop: 40,
  },
});
