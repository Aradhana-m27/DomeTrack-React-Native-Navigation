import { useState } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';

const TARGETS = [
  { id: 'orion', name: 'Orion Nebula', mag: '4.0 mag', window: '8:30 PM – 2:00 AM', note: 'Best through wide-field binoculars.' },
  { id: 'pleiades', name: 'Pleiades Cluster', mag: '1.6 mag', window: '7:15 PM – 1:00 AM', note: 'Seven Sisters glowing near the zenith.' },
  { id: 'saturn', name: 'Saturn & Rings', mag: '0.6 mag', window: '6:45 PM – 9:40 PM', note: 'Low western horizon; steady seeing helps.' },
  { id: 'andromeda', name: 'Andromeda Core', mag: '3.4 mag', window: '7:00 PM – 11:30 PM', note: 'Away from city streetlamps.' },
];

export default function CourseListScreen() {
  const [observed, setObserved] = useState({ orion: true });

  const toggleObserved = (id) => {
    setObserved((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const count = Object.values(observed).filter(Boolean).length;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <Text style={styles.kicker}>TONIGHT&apos;S SKY ATLAS</Text>
          <Text style={styles.counter}>{count}/{TARGETS.length} LOGGED</Text>
        </View>
        <Text style={styles.heroTitle}>Celestial Targets</Text>
        <Text style={styles.heroSub}>Tap any object to log a sighting for your session.</Text>
      </View>

      {TARGETS.map((item) => {
        const isLogged = !!observed[item.id];
        return (
          <Pressable
            key={item.id}
            onPress={() => toggleObserved(item.id)}
            style={({ pressed }) => [
              styles.card,
              isLogged && styles.cardLogged,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.row}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={[styles.badge, isLogged && styles.badgeLogged]}>
                {isLogged ? 'OBSERVED' : item.mag}
              </Text>
            </View>
            <Text style={styles.window}>{item.window}</Text>
            <Text style={styles.note}>{item.note}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, gap: 14, paddingBottom: 32 },
  hero: {
    backgroundColor: '#17213E',
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(242, 201, 125, 0.35)',
    gap: 6,
  },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  kicker: { color: '#F2C97D', fontSize: 11, fontWeight: '800', letterSpacing: 1.4 },
  counter: { color: '#8BC5FF', fontSize: 12, fontWeight: '700' },
  heroTitle: { color: '#E6ECFF', fontSize: 26, fontWeight: '800', letterSpacing: -0.4 },
  heroSub: { color: '#A7B5D9', fontSize: 14, lineHeight: 20 },
  card: {
    backgroundColor: '#141D37',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 197, 255, 0.2)',
    gap: 6,
  },
  cardLogged: {
    borderColor: 'rgba(242, 201, 125, 0.65)',
    backgroundColor: '#1B274A',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { color: '#E6ECFF', fontSize: 17, fontWeight: '700' },
  badge: {
    color: '#8BC5FF',
    backgroundColor: 'rgba(139, 197, 255, 0.14)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 11,
    fontWeight: '700',
  },
  badgeLogged: {
    color: '#0D1326',
    backgroundColor: '#F2C97D',
  },
  window: { color: '#F2C97D', fontSize: 12, fontWeight: '600' },
  note: { color: '#A7B5D9', fontSize: 13, lineHeight: 19 },
  pressed: { opacity: 0.88 },
});