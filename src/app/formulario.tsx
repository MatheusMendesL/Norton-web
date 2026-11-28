import { useState } from 'react';
import {
    Alert, KeyboardAvoidingView, Platform, Pressable,
    ScrollView, StyleSheet, Text, TextInput,
} from 'react-native';

type Erros = {
  nome?: string; email?: string; senha?: string;
  telefone?: string; endereco?: string;
};

export default function Formulario() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [telefone, setTelefone] = useState('');
  const [endereco, setEndereco] = useState('');
  const [erros, setErros] = useState<Erros>({});

  function validar() {
    const e: Erros = {};
    const digitos = telefone.replace(/\D/g, '');
    if (nome.trim().length < 3) e.nome = 'Mínimo de 3 letras';
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'E-mail inválido';
    if (senha.length < 6) e.senha = 'Mínimo de 6 caracteres';
    if (digitos.length < 10 || digitos.length > 11)
      e.telefone = 'Telefone inválido';
    if (endereco.trim().length < 5) e.endereco = 'Endereço inválido';
    setErros(e);
    return Object.keys(e).length === 0;
  }

  function enviar() {
    if (!validar()) return;
    Alert.alert('Cadastro enviado', `Olá, ${nome}!`);
    setNome(''); setEmail(''); setSenha('');
    setTelefone(''); setEndereco('');
    setErros({});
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
        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Seu nome completo"
        />
        {erros.nome && <Text style={styles.erro}>{erros.nome}</Text>}

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="voce@exemplo.com"
        />
        {erros.email && <Text style={styles.erro}>{erros.email}</Text>}

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          placeholder="Mínimo de 6 caracteres"
        />
        {erros.senha && <Text style={styles.erro}>{erros.senha}</Text>}

        <Text style={styles.label}>Telefone</Text>
        <TextInput
          style={styles.input}
          value={telefone}
          onChangeText={setTelefone}
          keyboardType="phone-pad"
          placeholder="(11) 91234-5678"
        />
        {erros.telefone && <Text style={styles.erro}>{erros.telefone}</Text>}

        <Text style={styles.label}>Endereço</Text>
        <TextInput
          style={styles.input}
          value={endereco}
          onChangeText={setEndereco}
          autoCapitalize="words"
          placeholder="Rua, número, bairro, cidade"
        />
        {erros.endereco && <Text style={styles.erro}>{erros.endereco}</Text>}

        <Pressable style={styles.button} onPress={enviar}>
          <Text style={styles.buttonText}>Enviar</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 6 },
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
