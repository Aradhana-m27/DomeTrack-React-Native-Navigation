import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../context/auth-context';
import { SPIDEY_THEME } from '../theme/spider-theme';

const LORE_CARDS = [
  {
    tag: 'CANON RULE',
    title: 'Anchor Events Hold the Timeline',
    body: 'Sudden shifts in city-scale coordinates spike watch alarms—always check the Roster before jumping.',
  },
  {
    tag: 'WEB-SHOOTER TIP',
    title: 'Route Groups Keep URLs Clean',
    body: '(auth) groups login and register under one stack without leaking /auth into the browser address bar.',
  },
  {
    tag: 'LAB STATUS',
    title: 'API Routes Live on /api/*',
    body: 'Server endpoints sit right next to your screens inside src/app/api/*+api.ts.',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const { currentUser, universe, logout } = useAuth();
  const [loreIdx, setLoreIdx] = useState(0);
  const [apiStatus, setApiStatus] = useState<string>('Web-Relay idle · tap to ping /api/heroes');

  const activeLore = LORE_CARDS[loreIdx];

  async function pingHeroesApi() {
    setApiStatus('Pinging Web-Relay...');
    try {
      const res = await fetch('/api/heroes');
      const data = (await res.json()) as { ok?: boolean; count?: number };
      setApiStatus(
        res.ok
          ? `200 OK · ${data.count ?? 0} heroes synced from Web-Relay`
          : `Error ${res.status}`
      );
    } catch {
      setApiStatus('Fetch failed (restart Expo server if needed)');
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.hud}>
        <Text style={styles.hudLabel}>{currentUser ? 'ACTIVE PASS' : 'GUEST MODE'}</Text>
        <Text style={styles.hudValue}>
          {currentUser ? `${currentUser} · ${universe}` : 'Sign in to unlock personal pass'}
        </Text>
      </View>

      <Text style={styles.title}>Spider-Verse HQ</Text>

      <Pressable
        style={styles.loreCard}
        onPress={() => setLoreIdx((i) => (i + 1) % LORE_CARDS.length)}
      >
        <View style={styles.loreTop}>
          <Text style={styles.loreTag}>{activeLore.tag}</Text>
          <Text style={styles.loreCounter}>
            {loreIdx + 1}/{LORE_CARDS.length} · Tap
          </Text>
        </View>
        <Text style={styles.loreTitle}>{activeLore.title}</Text>
        <Text style={styles.loreBody}>{activeLore.body}</Text>
      </Pressable>

      <View style={styles.grid}>
        <Link href="/heroes" style={styles.tile}>Heroes Roster (4 Dossiers)</Link>
        <Link href="/modal" style={styles.tile}>Web-Shooter Modal</Link>
        <Pressable style={styles.apiBtn} onPress={pingHeroesApi}>
          <Text style={styles.apiBtnText}>Ping Web-Relay (/api/heroes)</Text>
          <Text style={styles.apiStatus}>{apiStatus}</Text>
        </Pressable>
        {currentUser ? (
          <Pressable style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutText}>Sign Out</Text>
          </Pressable>
        ) : (
          <Link href="/login" style={[styles.tile, styles.highlightTile]}>Login / Register</Link>
        )}
      </View>

      <Pressable style={styles.cta} onPress={() => router.push('/heroes/gwen')}>
        <Text style={styles.ctaText}>Open Ghost-Spider File</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', gap: 14, backgroundColor: SPIDEY_THEME.bg },
  hud: {
    backgroundColor: SPIDEY_THEME.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: SPIDEY_THEME.border,
    gap: 3,
  },
  hudLabel: { color: SPIDEY_THEME.cyan, fontSize: 11, fontWeight: '900', letterSpacing: 1.2 },
  hudValue: { color: SPIDEY_THEME.text, fontSize: 15, fontWeight: '700' },
  title: { fontSize: 30, fontWeight: '900', color: SPIDEY_THEME.text },
  loreCard: {
    backgroundColor: SPIDEY_THEME.surfaceAlt,
    borderRadius: 16,
    padding: 15,
    borderWidth: 1.5,
    borderColor: SPIDEY_THEME.accent,
    gap: 6,
  },
  loreTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  loreTag: { color: SPIDEY_THEME.accentSoft, fontSize: 11, fontWeight: '900', letterSpacing: 1 },
  loreCounter: { color: SPIDEY_THEME.cyan, fontSize: 11, fontWeight: '800' },
  loreTitle: { color: SPIDEY_THEME.text, fontSize: 17, fontWeight: '800' },
  loreBody: { color: SPIDEY_THEME.muted, fontSize: 13, lineHeight: 19 },
  grid: { gap: 10 },
  tile: {
    backgroundColor: SPIDEY_THEME.surface,
    color: SPIDEY_THEME.text,
    padding: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: SPIDEY_THEME.border,
    fontSize: 15,
    fontWeight: '700',
  },
  highlightTile: { borderColor: SPIDEY_THEME.accent, color: SPIDEY_THEME.accentSoft },
  apiBtn: {
    backgroundColor: SPIDEY_THEME.surfaceAlt,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: SPIDEY_THEME.cyan,
    gap: 3,
  },
  apiBtnText: { color: SPIDEY_THEME.cyan, fontWeight: '800', fontSize: 15 },
  apiStatus: { color: SPIDEY_THEME.muted, fontSize: 12 },
  logoutBtn: {
    backgroundColor: SPIDEY_THEME.surface,
    padding: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: SPIDEY_THEME.danger,
    alignItems: 'center',
  },
  logoutText: { color: SPIDEY_THEME.danger, fontWeight: '800', fontSize: 15 },
  cta: { backgroundColor: SPIDEY_THEME.accent, padding: 15, borderRadius: 14, alignItems: 'center' },
  ctaText: { color: SPIDEY_THEME.bg, fontWeight: '900', fontSize: 16 },
});