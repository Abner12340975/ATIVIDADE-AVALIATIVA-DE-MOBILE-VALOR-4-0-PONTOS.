import React from 'react';
import { StyleSheet, Text, View, StatusBar } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Ajusta a barra de status do celular para combinar */}
      <StatusBar barStyle="light-content" />
      
      <Text style={styles.textCustom}>
        HELLO WORLD
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // Cor de fundo: Verde Esmeralda
    backgroundColor: '#2ecc71', 
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCustom: {
    // Tamanho de fonte grande
    fontSize: 45,
    fontWeight: '900',
    // Cor do texto: Branco para alto contraste
    color: '#FFFFFF',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});