import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../../context/auth-context';
import { SPIDEY_THEME } from '../../theme/spider-theme';

export default function LoginScreen() {
  const { login } = useAuth();
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    setError(null);
    setLoading(true);
    const res = await login(username, password);
    setLoading(false);

    if (!res.ok) {
      setError(res.error ?? 'Sign-in failed.');
      return;
    }
    router.replace('/');
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.badge}>MULTIVERSE AUTH</Text>
        <Text style={styles.title}>Spider Pass Login</Text>
        <Text style={styles.subtitle}>Sign in with a registered Spider-ID to unlock your session.</Text>

        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="Spider-ID (e.g. miles)"
          placeholderTextColor={SPIDEY_THEME.muted}
          autoCapitalize="none"
          style={styles.input}
        />

        <View style={styles.passwordRow}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor={SPIDEY_THEME.muted}
            secureTextEntry={!showPassword}
            style={[styles.input, styles.passwordInput]}
          />
          <Pressable style={styles.toggleBtn} onPress={() => setShowPassword((v) => !v)}>
            <Text style={styles.toggleText}>{showPassword ? 'Hide' : 'Show'}</Text>
          </Pressable>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable style={styles.primaryBtn} onPress={onSubmit} disabled={loading}>
          {loading ? (
            <ActivityIndicator color={SPIDEY_THEME.bg} />
          ) : (
            <Text style={styles.primaryBtnText}>Enter Spider-Verse</Text>
          )}
        </Pressable>

        <View style={styles.footerLinks}>
          <Link href="/register" style={styles.link}>Create Account</Link>
          <Link href="/" style={styles.link}>Back to HQ</Link>
        </View>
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
    borderColor: SPIDEY_THEME.accent,
    gap: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    color: SPIDEY_THEME.cyan,
    backgroundColor: SPIDEY_THEME.surfaceAlt,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  title: { fontSize: 26, fontWeight: '900', color: SPIDEY_THEME.text },
  subtitle: { fontSize: 13, color: SPIDEY_THEME.muted, lineHeight: 19 },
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
  passwordRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  passwordInput: { flex: 1 },
  toggleBtn: {
    borderWidth: 1,
    borderColor: SPIDEY_THEME.border,
    backgroundColor: SPIDEY_THEME.surfaceAlt,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 12,
  },
  toggleText: { color: SPIDEY_THEME.accentSoft, fontWeight: '700', fontSize: 13 },
  error: { color: SPIDEY_THEME.danger, fontSize: 13, fontWeight: '600' },
  primaryBtn: {
    backgroundColor: SPIDEY_THEME.accent,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryBtnText: { color: SPIDEY_THEME.bg, fontWeight: '900', fontSize: 16 },
  footerLinks: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  link: { color: SPIDEY_THEME.accentSoft, fontWeight: '700', fontSize: 14 },
});