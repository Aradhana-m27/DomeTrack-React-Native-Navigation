import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../../context/auth-context';
import { SPIDEY_THEME } from '../../theme/spider-theme';

export default function RegisterScreen() {
  const { register } = useAuth();
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [universe, setUniverse] = useState('Earth-1610');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onRegister() {
    setError(null);
    setLoading(true);
    const res = await register(username, password, universe);
    setLoading(false);

    if (!res.ok) {
      setError(res.error ?? 'Could not create account.');
      return;
    }
    router.replace('/');
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.badge}>NEW RECRUIT</Text>
        <Text style={styles.title}>Join Spider Society</Text>

        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="Spider-ID (min 3 chars)"
          placeholderTextColor={SPIDEY_THEME.muted}
          autoCapitalize="none"
          style={styles.input}
        />
        <TextInput
          value={universe}
          onChangeText={setUniverse}
          placeholder="Universe (e.g. Earth-65)"
          placeholderTextColor={SPIDEY_THEME.muted}
          style={styles.input}
        />
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Password (min 6 chars)"
          placeholderTextColor={SPIDEY_THEME.muted}
          secureTextEntry
          style={styles.input}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable style={styles.primaryBtn} onPress={onRegister} disabled={loading}>
          {loading ? (
            <ActivityIndicator color={SPIDEY_THEME.bg} />
          ) : (
            <Text style={styles.primaryBtnText}>Create Spider Pass</Text>
          )}
        </Pressable>

        <Link href="/login" style={styles.link}>Already have an account? Sign in</Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: SPIDEY_THEME.bg },
  card: {
    backgroundColor: SPIDEY_THEME.surface,
    borderRadius: 20,
    padding: 22,
    borderWidth: 1.5,
    borderColor: SPIDEY_THEME.cyan,
    gap: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    color: SPIDEY_THEME.accentSoft,
    backgroundColor: SPIDEY_THEME.surfaceAlt,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  title: { fontSize: 26, fontWeight: '900', color: SPIDEY_THEME.text },
  input: {
    backgroundColor: SPIDEY_THEME.bg,
    color: SPIDEY_THEME.text,
    borderWidth: 1,
    borderColor: SPIDEY_THEME.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  error: { color: SPIDEY_THEME.danger, fontSize: 13, fontWeight: '600' },
  primaryBtn: {
    backgroundColor: SPIDEY_THEME.cyan,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryBtnText: { color: SPIDEY_THEME.bg, fontWeight: '900', fontSize: 16 },
  link: { color: SPIDEY_THEME.accentSoft, fontWeight: '700', fontSize: 14, textAlign: 'center', marginTop: 4 },
});