import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SPIDEY_THEME } from '../theme/spider-theme';

const ADVISORIES = [
  { title: 'Rift Beacon #04', detail: 'Minor harmonic echo near Midtown; no evacuation needed.' },
  { title: 'Watch Firmware', detail: 'Keep cross-dimension jumps under 3 hops per recharge.' },
  { title: 'Safe House Note', detail: 'Earth-65 rooftop relay is online with encrypted cache.' },
];

export default function ModalScreen() {
  const [selected, setSelected] = useState(0);

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.badge}>WEB-SHOOTER ALERT</Text>
        <Text style={styles.title}>Multiverse Advisories</Text>

        <View style={styles.tabs}>
          {ADVISORIES.map((item, idx) => (
            <Pressable
              key={item.title}
              onPress={() => setSelected(idx)}
              style={[styles.tab, selected === idx && styles.tabActive]}
            >
              <Text style={[styles.tabText, selected === idx && styles.tabTextActive]}>
                #{idx + 1}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.detailBox}>
          <Text style={styles.detailTitle}>{ADVISORIES[selected].title}</Text>
          <Text style={styles.detailBody}>{ADVISORIES[selected].detail}</Text>
        </View>

        <Link href="/" style={styles.closeLink}>Close & Return to HQ</Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: SPIDEY_THEME.bg },
  card: {
    backgroundColor: SPIDEY_THEME.surface,
    borderRadius: 20,
    padding: 20,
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
    fontWeight: '900',
  },
  title: { color: SPIDEY_THEME.text, fontSize: 24, fontWeight: '900' },
  tabs: { flexDirection: 'row', gap: 8 },
  tab: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: SPIDEY_THEME.surfaceAlt,
    alignItems: 'center',
  },
  tabActive: { backgroundColor: SPIDEY_THEME.cyan },
  tabText: { color: SPIDEY_THEME.text, fontWeight: '800' },
  tabTextActive: { color: SPIDEY_THEME.bg },
  detailBox: {
    backgroundColor: SPIDEY_THEME.bg,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: SPIDEY_THEME.border,
    gap: 6,
  },
  detailTitle: { color: SPIDEY_THEME.accentSoft, fontSize: 16, fontWeight: '800' },
  detailBody: { color: SPIDEY_THEME.text, fontSize: 14, lineHeight: 20 },
  closeLink: { color: SPIDEY_THEME.cyan, fontWeight: '800', textAlign: 'center', marginTop: 4 },
});