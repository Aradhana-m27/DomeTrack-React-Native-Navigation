import { Link, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { HEROES_DATA } from '../../data/heroes-data';
import { SPIDEY_THEME } from '../../theme/spider-theme';

export default function HeroDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const hero = HEROES_DATA.find((item) => item.id === id) ?? HEROES_DATA[0];

  const [noteIndex, setNoteIndex] = useState(0);
  const [combatMode, setCombatMode] = useState<'RECON' | 'INTERCEPT' | 'ANCHOR'>('RECON');

  const modeSummary = {
    RECON: 'Silent perimeter scan active · Watch beacon low-signature.',
    INTERCEPT: 'High-velocity swing vectors locked · Backup tether armed.',
    ANCHOR: 'Dimensional rift stabilization prioritized · Rerouting squad.',
  }[combatMode];

  return (
    <View style={styles.screen}>
      <View style={[styles.card, { borderColor: hero.accent }]}>
        <Text style={[styles.universe, { color: hero.accent }]}>{hero.universe}</Text>
        <Text style={styles.title}>{hero.codename}</Text>
        <Text style={styles.subtitle}>{hero.name} · {hero.role}</Text>
        <Text style={styles.bio}>{hero.bio}</Text>

        <Text style={styles.sectionLabel}>COMBAT POSTURE (TAP TO SWITCH)</Text>
        <View style={styles.row}>
          {(['RECON', 'INTERCEPT', 'ANCHOR'] as const).map((mode) => (
            <Pressable
              key={mode}
              onPress={() => setCombatMode(mode)}
              style={[styles.modeBtn, combatMode === mode && { backgroundColor: hero.accent }]}
            >
              <Text style={[styles.modeText, combatMode === mode && { color: SPIDEY_THEME.bg }]}>
                {mode}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.modeNote}>{modeSummary}</Text>

        <View style={styles.noteBox}>
          <Text style={styles.sectionLabel}>
            FIELD NOTE {noteIndex + 1} / {hero.fieldNotes.length}
          </Text>
          <Text style={styles.noteText}>{hero.fieldNotes[noteIndex]}</Text>
          <Pressable
            style={styles.cycleBtn}
            onPress={() => setNoteIndex((i) => (i + 1) % hero.fieldNotes.length)}
          >
            <Text style={styles.cycleText}>Next Field Note</Text>
          </Pressable>
        </View>

        <Link href="/heroes" style={styles.link}>Back to Roster</Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 18, justifyContent: 'center', backgroundColor: SPIDEY_THEME.bg },
  card: {
    backgroundColor: SPIDEY_THEME.surface,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1.5,
    gap: 10,
  },
  universe: { fontSize: 12, fontWeight: '900', letterSpacing: 1.2 },
  title: { color: SPIDEY_THEME.text, fontSize: 28, fontWeight: '900' },
  subtitle: { color: SPIDEY_THEME.muted, fontSize: 14, fontWeight: '700' },
  bio: { color: SPIDEY_THEME.text, fontSize: 15, lineHeight: 22 },
  sectionLabel: { color: SPIDEY_THEME.cyan, fontSize: 11, fontWeight: '900', letterSpacing: 1, marginTop: 4 },
  row: { flexDirection: 'row', gap: 8 },
  modeBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: SPIDEY_THEME.surfaceAlt,
    borderWidth: 1,
    borderColor: SPIDEY_THEME.border,
    alignItems: 'center',
  },
  modeText: { color: SPIDEY_THEME.text, fontSize: 12, fontWeight: '800' },
  modeNote: { color: SPIDEY_THEME.accentSoft, fontSize: 13, lineHeight: 19 },
  noteBox: {
    backgroundColor: SPIDEY_THEME.bg,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: SPIDEY_THEME.border,
    gap: 8,
  },
  noteText: { color: SPIDEY_THEME.text, fontSize: 14, lineHeight: 20 },
  cycleBtn: {
    alignSelf: 'flex-start',
    backgroundColor: SPIDEY_THEME.surfaceAlt,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  cycleText: { color: SPIDEY_THEME.cyan, fontWeight: '800', fontSize: 12 },
  link: { color: SPIDEY_THEME.accentSoft, fontWeight: '700', marginTop: 6, textAlign: 'center' },
});