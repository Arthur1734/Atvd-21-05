import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import Task, { TaskItem } from './Task';
import { colors } from '../styles/globalStyles';

interface TaskListProps {
  tasks: TaskItem[];
  onTaskPress?: (task: TaskItem) => void;
}

export default function TaskList({ tasks, onTaskPress }: TaskListProps) {
  const concludedTasks = tasks.filter((t) => t.completed);
  const pendingTasks = tasks.filter((t) => !t.completed);

  const sections = [
    { title: 'Concluidas', data: concludedTasks },
    { title: 'Pendentes', data: pendingTasks },
  ];

  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <Task task={item} onPress={onTaskPress} />}
      renderSectionHeader={({ section: { title } }) => (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>
      )}
      renderSectionFooter={({ section }) =>
        section.data.length === 0 ? (
          <Text style={styles.emptyText}>Nenhuma tarefa nesta categoria.</Text>
        ) : null
      }
      stickySectionHeadersEnabled={false}
    />
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    backgroundColor: colors.gray,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginTop: 12,
    marginBottom: 4,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: colors.black,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
    paddingVertical: 12,
  },
});
