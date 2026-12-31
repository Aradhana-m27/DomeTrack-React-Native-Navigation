import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const SECTIONS = ['Gear', 'How to Watch', 'Sky Cheat Sheet'];

const GEAR_GUIDE = [
  {
    name: 'Naked Eye',
    tag: 'Wide Sky',
    bestFor: 'Constellations, meteor showers, Milky Way bands, big moon phases.',
    limitation: 'No magnification; faint nebulae look like smudges.',
    proTip: 'Lie back on a mat and give your eyes 20–30 minutes for dark adaptation.',
  },
  {
    name: 'Binoculars (7x50 / 10x50)',
    tag: 'Sweet Spot',
    bestFor: 'Star clusters (Pleiades), lunar craters, Jupiter moons, Andromeda.',
    limitation: 'Handheld shake gets noticeable above 10x zoom.',
    proTip: 'Brace your elbows on a railing, car roof, or tripod adapter.',
  },
  {
    name: 'Telescope',
    tag: 'Close-Up',
    bestFor: 'Saturn’s rings, cloud bands on Jupiter, double stars, planetary nebulae.',
    limitation: 'Narrow field of view; takes time to align and cool down.',
    proTip: 'Start with your lowest-power (widest) eyepiece to locate the target first.',
  },
];

const WATCH_STEPS = [
  {
    step: '01',
    title: 'Kill the glare',
    detail: 'Step away from direct streetlights and use night/red mode instead of blasting white phone screens.',
  },
  {
    step: '02',
    title: 'Use averted vision',
    detail: 'Look slightly to the side of a faint star or cluster—your peripheral rods pick up low light better.',
  },
  {
    step: '03',
    title: 'Star-hop from an anchor',
    detail: 'Find a bright star or planet first, then move in small jumps toward dimmer targets.',
  },
];

const CHEAT_SHEET = [
  { label: 'Magnitude scale', value: 'Lower = brighter (Venus ~ -4, Sirius ~ -1.5, naked-eye limit ~ 6)' },
  { label: 'Seeing vs. Transparency', value: 'Seeing = steady air (planets). Transparency = low haze/dust (nebulae).' },
  { label: 'Best moon timing', value: 'New moon & thin crescents win for deep sky; full moon is best for craters.' },
];

export default function AboutScreen({ route }) {
  const [activeTab, setActiveTab] = useState('Gear');
  const incomingTopic = route?.params?.topic;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <Text style={styles.kicker}>NOVA FIELD MANUAL</Text>
        <Text style={styles.title}>
          {incomingTopic || 'Stargazing & Optics Guide'}
        </Text>
        <Text style={styles.subtitle}>
          Practical rules for picking gear, spotting faint objects, and reading the night sky.
        </Text>
      </View>

      {/* Section Switcher */}
      <View style={styles.tabsRow}>
        {SECTIONS.map((tab) => {
          const selected = tab === activeTab;
          return (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tabPill, selected && styles.tabPillActive]}
            >
              <Text style={[styles.tabText, selected && styles.tabTextActive]}>
                {tab}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {activeTab === 'Gear' && (
        <View style={styles.stack}>
          {GEAR_GUIDE.map((item) => (
            <View key={item.name} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.tag}</Text>
                </View>
              </View>
              <Text style={styles.line}>
                <Text style={styles.bold}>Best for: </Text>
                {item.bestFor}
              </Text>
              <Text style={styles.line}>
                <Text style={styles.bold}>Trade-off: </Text>
                {item.limitation}
              </Text>
              <Text style={styles.tip}>Tip: {item.proTip}</Text>
            </View>
          ))}
        </View>
      )}

      {activeTab === 'How to Watch' && (
        <View style={styles.stack}>
          {WATCH_STEPS.map((s) => (
            <View key={s.step} style={styles.stepCard}>
              <Text style={styles.stepNum}>{s.step}</Text>
              <View style={styles.stepBody}>
                <Text style={styles.cardTitle}>{s.title}</Text>
                <Text style={styles.line}>{s.detail}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {activeTab === 'Sky Cheat Sheet' && (
        <View style={styles.stack}>
          {CHEAT_SHEET.map((row) => (
            <View key={row.label} style={styles.card}>
              <Text style={styles.cheatLabel}>{row.label}</Text>
              <Text style={styles.line}>{row.value}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1326' },
  content: { padding: 16, gap: 14, paddingBottom: 36 },
  hero: {
    backgroundColor: '#17213E',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(242, 201, 125, 0.35)',
    gap: 6,
  },
  kicker: {
    color: '#8BC5FF',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.3,
  },
  title: { color: '#E6ECFF', fontSize: 22, fontWeight: '900' },
  subtitle: { color: '#A7B5D9', fontSize: 13, lineHeight: 19 },
  tabsRow: { flexDirection: 'row', gap: 8 },
  tabPill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#17213E',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(139, 197, 255, 0.22)',
  },
  tabPillActive: {
    backgroundColor: '#F2C97D',
    borderColor: '#F2C97D',
  },
  tabText: { color: '#A7B5D9', fontSize: 12, fontWeight: '800' },
  tabTextActive: { color: '#0D1326' },
  stack: { gap: 12 },
  card: {
    backgroundColor: '#17213E',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 197, 255, 0.2)',
    gap: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: { color: '#E6ECFF', fontSize: 16, fontWeight: '800', flex: 1 },
  badge: {
    backgroundColor: 'rgba(139, 197, 255, 0.16)',
    borderColor: '#8BC5FF',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  badgeText: { color: '#8BC5FF', fontSize: 11, fontWeight: '800' },
  line: { color: '#CBD5F5', fontSize: 13, lineHeight: 19 },
  bold: { color: '#E6ECFF', fontWeight: '800' },
  tip: {
    color: '#F2C97D',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
    lineHeight: 18,
  },
  stepCard: {
    flexDirection: 'row',
    gap: 14,
    backgroundColor: '#17213E',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(242, 201, 125, 0.25)',
    alignItems: 'flex-start',
  },
  stepNum: {
    color: '#F2C97D',
    fontSize: 20,
    fontWeight: '900',
    width: 34,
  },
  stepBody: { flex: 1, gap: 4 },
  cheatLabel: { color: '#F2C97D', fontSize: 14, fontWeight: '800' },
});