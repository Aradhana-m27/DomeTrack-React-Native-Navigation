import { Link, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function CatchAllHeroScreen() {
  const { rest } = useLocalSearchParams<{ rest?: string[] }>();
  const joined = Array.isArray(rest) ? rest.join(' / ') : rest ?? '';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Catch-All Segments</Text>
      <Text style={styles.sub}>{joined}</Text>
      <Link href="/heroes" style={styles.link}>Back to Roster</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12, padding: 24, backgroundColor: '#0B0914' },
  title: { fontSize: 22, fontWeight: '700', color: '#FFFFFF' },
  sub: { fontSize: 16, color: '#FFB38A' },
  link: { fontSize: 16, color: '#FF7A45' },
});