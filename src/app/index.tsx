const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center',
    justifyContent: 'center', gap: 16 },
  title: { fontSize: 28, fontWeight: 'bold' },
  link: { fontSize: 16, color: '#3A86FF' },
  button: { backgroundColor: '#3A86FF', padding: 14,
    borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 16 },
});


import { Link, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Inicio() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo!</Text>
      <Link href="/formulario" style={styles.link}>
        Ir para o formulário
      </Link>
      <Pressable
        style={styles.button}
        onPress={() => router.push('/sobre')}
      >
        <Text style={styles.buttonText}>Abrir tela Sobre</Text>
      </Pressable>
    </View>
  );
}

