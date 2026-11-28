// final de app/index.tsx
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center',
    justifyContent: 'center', gap: 16 },
  title: { fontSize: 28, fontWeight: 'bold' },
  link: { fontSize: 16, color: '#3A86FF' },
  button: { backgroundColor: '#3A86FF', padding: 14,
    borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 16 },
});

// app/sobre.tsx
import { StyleSheet, Text, View } from 'react-native';

export default function Sobre() {
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>
        Sobre o app
      </Text>
      <Text>Projeto da aula de React Native com Expo.</Text>
    </View>
  );
}
