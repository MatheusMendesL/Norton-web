import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert, KeyboardAvoidingView, Platform, Pressable,
    ScrollView, StyleSheet, Text, TextInput,
} from 'react-native';

type Erros = { email?: string; senha?: string };

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState<Erros>({});

  function validar() {
    const e: Erros = {};
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) e.email = 'E-mail inválido';
    if (senha.length < 6) e.senha = 'Mínimo de 6 caracteres';
    setErros(e);
    return Object.keys(e).length === 0;
  }

  function entrar() {
    if (!validar()) return;
    Alert.alert('Login realizado', `Bem-vindo, ${email.trim()}!`);
    setEmail('');
    setSenha('');
    setErros({});
    router.replace('/');
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Entrar</Text>

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          placeholder="voce@exemplo.com"
        />
        {erros.email && <Text style={styles.erro}>{erros.email}</Text>}

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          autoCapitalize="none"
          autoComplete="password"
          placeholder="Sua senha"
          onSubmitEditing={entrar}
        />
        {erros.senha && <Text style={styles.erro}>{erros.senha}</Text>}

        <Pressable style={styles.button} onPress={entrar}>
          <Text style={styles.buttonText}>Entrar</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 6 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  label: { fontSize: 15, fontWeight: '600', marginTop: 10 },
  input: {
    borderWidth: 1, borderColor: '#B9C6E6',
    borderRadius: 8, padding: 12, fontSize: 16,
    backgroundColor: '#fff',
  },
  erro: { color: '#D93025', fontSize: 13 },
  button: { backgroundColor: '#3A86FF', padding: 14,
    borderRadius: 8, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontSize: 16,
    fontWeight: 'bold' },
});
