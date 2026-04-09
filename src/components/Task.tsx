import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, fonts } from '../styles/globalStyles';

export interface TaskItem {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string;
  priority?: 'alta' | 'media' | 'baixa';
}

interface TaskProps {
  task: TaskItem;
  onPress?: (task: TaskItem) => void;
}

export default function Task({ task, onPress }: TaskProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isOverdue = task.dueDate ? new Date(task.dueDate) < today : false;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress?.(task)}
      activeOpacity={0.7}
    >
      <View style={styles.row}>
        <Text style={styles.title}>{task.title}</Text>
        <Text
          style={[
            styles.status,
            { color: task.completed ? colors.green : colors.red },
          ]}
        >
          {task.completed ? 'Concluida' : 'Pendente'}
        </Text>
      </View>

      {task.dueDate && (
        <Text
          style={[
            styles.dueDate,
            { color: isOverdue ? colors.red : colors.green },
          ]}
        >
          {isOverdue ? 'Vencido' : 'No prazo'} - {task.dueDate}
        </Text>
      )}

      {task.priority && (
        <View
          style={[
            styles.priorityBadge,
            {
              backgroundColor:
                task.priority === 'alta'
                  ? colors.red
                  : task.priority === 'media'
                  ? colors.yellow
                  : colors.green,
            },
          ]}
        >
          <Text style={styles.priorityText}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    padding: 16,
    marginVertical: 6,
    borderRadius: 8,
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: fonts.baseFontSize,
    fontWeight: '600',
    flex: 1,
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  dueDate: {
    fontSize: 13,
    marginTop: 4,
  },
  priorityBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    marginTop: 6,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
});
