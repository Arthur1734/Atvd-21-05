import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../styles/globalStyles';
import { useFilter, useSetFilter, FilterType } from '../store/useTaskStore';

export default function TaskFilter() {
  const currentFilter = useFilter();
  const setFilter = useSetFilter();

  const filters: { label: string; value: FilterType }[] = [
    { label: 'Todas', value: 'all' },
    { label: 'Concluidas', value: 'completed' },
    { label: 'Pendentes', value: 'pending' },
  ];

  return (
    <View style={styles.container}>
      {filters.map((f) => {
        const isActive = currentFilter === f.value;
        return (
          <TouchableOpacity
            key={f.value}
            style={[
              styles.button,
              {
                backgroundColor: isActive ? colors.black : colors.white,
              },
            ]}
            onPress={() => setFilter(f.value)}
          >
            <Text
              style={[
                styles.buttonText,
                { color: isActive ? colors.white : colors.black },
              ]}
            >
              {f.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginVertical: 12,
  },
  button: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.black,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
