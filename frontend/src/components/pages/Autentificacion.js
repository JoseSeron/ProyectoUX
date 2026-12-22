import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../config/firebase';

export default function Autentificacion() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [esRegistro, setEsRegistro] = useState(false);
  const [error, setError] = useState('');

  const enviar = async () => {
    setError('');
    try {
      const accion = esRegistro ? createUserWithEmailAndPassword : signInWithEmailAndPassword;
      await accion(auth, email.trim(), password);
    } catch (e) {
      setError('No se pudo continuar (' + e.code + ')');
    }
  };

  return (
    <View style={styles.pantalla}>
      <Text style={styles.titulo}>{esRegistro ? 'Crear cuenta' : 'Iniciar sesión'}</Text>
      <TextInput style={styles.input} placeholder="Correo" value={email}
        onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Contraseña (mínimo 6)" value={password}
        onChangeText={setPassword} secureTextEntry />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title={esRegistro ? 'Registrarme' : 'Entrar'} onPress={enviar} />
      <Button title={esRegistro ? 'Ya tengo cuenta' : 'Crear una cuenta'}
        onPress={() => setEsRegistro(!esRegistro)} />
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, justifyContent: 'center', padding: 24, gap: 12 },
  titulo: { fontSize: 24, fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#999', borderRadius: 8, padding: 12 },
  error: { color: 'red' },
});