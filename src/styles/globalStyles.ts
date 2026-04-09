import { StyleSheet } from 'react-native';

export const colors = {
  primaryColor: '#1E88E5',
  backgroundColor: '#F5F5F5',
  white: '#FFFFFF',
  black: '#000000',
  gray: '#E0E0E0',
  red: '#E53935',
  green: '#43A047',
  yellow: '#FDD835',
};

export const fonts = {
  baseFontSize: 16,
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primaryColor,
    marginBottom: 16,
  },
  text: {
    fontSize: fonts.baseFontSize,
    color: colors.black,
  },
});
