import { Link, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { HEROES_DATA } from '../../data/heroes-data';
import { SPIDEY_THEME } from '../../theme/spider-theme';

const FILTERS = ['ALL', 'HIGH STEALTH', 'HIGH INTELLECT'] as const;

export default function HeroesRosterScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('ALL');
  const [pinnedIds, setPinnedIds] = useState<string[]>(['gwen']);

  const visibleHeroes = useMemo(() => {
    if (filter === 'HIGH STEALTH') {
      return HEROES_DATA.filter((h) => h.stats.stealth >= 88);
    }
    if (filter === 'HIGH INTELLECT') {
      return HEROES_DATA.filter((h) => h.stats.intellect >= 90);
    }
    return HEROES_DATA;
  }, [filter]);

  function togglePin(id: string) {
    setPinnedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.banner}>
        <Text style={styles.kicker}>LIVE DOSSIER FEED</Text>
        <Text style={styles.heading}>Spider-Verse Roster</Text>
        <Text style={styles.sub}>
          {pinnedIds.length} pinned · Tap any filter to sort combat profiles
        </Text>

        <View style={styles.filterRow}>
          {FILTERS.map((item) => {
            const active = item === filter;
            return (
              <Pressable
                key={item}
                onPress={() => setFilter(item)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{item}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {visibleHeroes.map((hero) => {
        const isPinned = pinnedIds.includes(hero.id);
        return (
          <View key={hero.id} style={[styles.card, { borderColor: hero.accent }]}>
            <View style={styles.cardTop}>
              <View>
                <Text style={[styles.universe, { color: hero.accent }]}>{hero.universe}</Text>
                <Text style={styles.heroName}>
                  {hero.codename} · {hero.name}
                </Text>
              </View>
              <Pressable onPress={() => togglePin(hero.id)} style={styles.pinBtn}>
                <Text style={styles.pinText}>{isPinned ? 'Pinned' : 'Pin'}</Text>
              </Pressable>
            </View>

            <Text style={styles.bio}>{hero.bio}</Text>
            <Text style={styles.move}>Signature: {hero.signatureMove}</Text>

            <View style={styles.statsRow}>
              <Text style={styles.statPill}>AGI {hero.stats.agility}</Text>
              <Text style={styles.statPill}>INT {hero.stats.intellect}</Text>
              <Text style={styles.statPill}>STL {hero.stats.stealth}</Text>
            </View>

            <View style={styles.actions}>
              <Pressable
                style={[styles.openBtn, { backgroundColor: hero.accent }]}
                onPress={() => router.push(`/heroes/${hero.id}`)}
              >
                <Text style={styles.openBtnText}>Open Dossier</Text>
              </Pressable>
              <Link href={`/heroes/${hero.id}/telemetry/live`} style={styles.portalLink}>
                Portal Path
              </Link>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: SPIDEY_THEME.bg },
  content: { padding: 18, gap: 14, paddingBottom: 36 },
  banner: {
    backgroundColor: SPIDEY_THEME.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: SPIDEY_THEME.border,
    gap: 8,
  },
  kicker: { color: SPIDEY_THEME.cyan, fontSize: 11, fontWeight: '900', letterSpacing: 1.2 },
  heading: { color: SPIDEY_THEME.text, fontSize: 24, fontWeight: '900' },
  sub: { color: SPIDEY_THEME.muted, fontSize: 13 },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: SPIDEY_THEME.surfaceAlt,
    borderWidth: 1,
    borderColor: SPIDEY_THEME.border,
  },
  chipActive: { backgroundColor: SPIDEY_THEME.accent, borderColor: SPIDEY_THEME.accent },
  chipText: { color: SPIDEY_THEME.text, fontSize: 11, fontWeight: '800' },
  chipTextActive: { color: SPIDEY_THEME.bg },
  card: {
    backgroundColor: SPIDEY_THEME.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1.5,
    gap: 10,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 },
  universe: { fontSize: 11, fontWeight: '900', letterSpacing: 1 },
  heroName: { color: SPIDEY_THEME.text, fontSize: 18, fontWeight: '800' },
  pinBtn: {
    backgroundColor: SPIDEY_THEME.surfaceAlt,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: SPIDEY_THEME.border,
  },
  pinText: { color: SPIDEY_THEME.accentSoft, fontSize: 11, fontWeight: '800' },
  bio: { color: SPIDEY_THEME.text, fontSize: 14, lineHeight: 20 },
  move: { color: SPIDEY_THEME.accentSoft, fontSize: 13, fontWeight: '700' },
  statsRow: { flexDirection: 'row', gap: 8 },
  statPill: {
    backgroundColor: SPIDEY_THEME.bg,
    color: SPIDEY_THEME.cyan,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: '800',
  },
  actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  openBtn: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10 },
  openBtnText: { color: SPIDEY_THEME.bg, fontWeight: '900', fontSize: 13 },
  portalLink: { color: SPIDEY_THEME.accentSoft, fontWeight: '700', fontSize: 13 },
});