import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Anomaly Detected' }} />
      <View style={styles.container}>
        <Text style={styles.title}>404 — Dimension Not Found</Text>
        <Link href="/" style={styles.link}>Return to HQ</Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12, padding: 24, backgroundColor: '#0B0914' },
  title: { fontSize: 22, fontWeight: '700', color: '#FFFFFF' },
  link: { fontSize: 16, color: '#FF7A45' },
});