import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { colors, fonts } from '../styles/globalStyles';

interface AboutScreenProps {
  onClose: () => void;
}

export default function AboutScreen({ onClose }: AboutScreenProps) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Image
          source={require('../../assets/icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Gerenciador de Tarefas</Text>

        <Text style={styles.sectionTitle}>Sobre o App</Text>
        <Text style={styles.paragraph}>
          O Gerenciador de Tarefas e um aplicativo mobile desenvolvido para
          auxiliar no controle e organizacao de atividades do dia a dia. Com ele,
          voce pode criar, visualizar e gerenciar suas tarefas de forma simples e
          intuitiva.
        </Text>

        <Text style={styles.paragraph}>
          O aplicativo permite filtrar tarefas por status (concluidas ou
          pendentes), definir prioridades (alta, media ou baixa) e acompanhar
          prazos de entrega. A interface foi projetada para ser limpa e
          funcional, proporcionando uma experiencia agradavel ao usuario.
        </Text>

        <Text style={styles.paragraph}>
          Este projeto foi desenvolvido como parte de uma atividade academica da
          disciplina de Desenvolvimento Mobile, com o objetivo de praticar
          conceitos fundamentais de React Native, gerenciamento de estado e
          componentizacao.
        </Text>

        <Text style={styles.sectionTitle}>Tecnologias Utilizadas</Text>
        <View style={styles.techList}>
          <Text style={styles.techItem}>- React Native</Text>
          <Text style={styles.techItem}>- Expo</Text>
          <Text style={styles.techItem}>- TypeScript</Text>
          <Text style={styles.techItem}>- EAS (Expo Application Services)</Text>
        </View>

        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>Fechar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
  },
  content: {
    padding: 24,
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primaryColor,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.black,
    alignSelf: 'flex-start',
    marginBottom: 10,
    marginTop: 16,
  },
  paragraph: {
    fontSize: fonts.baseFontSize,
    lineHeight: 24,
    color: '#333',
    marginBottom: 12,
    textAlign: 'justify',
  },
  techList: {
    alignSelf: 'flex-start',
    marginBottom: 24,
  },
  techItem: {
    fontSize: fonts.baseFontSize,
    color: '#333',
    marginBottom: 4,
  },
  closeButton: {
    backgroundColor: colors.primaryColor,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 16,
    marginBottom: 40,
  },
  closeButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
