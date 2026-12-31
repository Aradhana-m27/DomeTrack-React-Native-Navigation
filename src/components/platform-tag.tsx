import { Platform, StyleSheet, Text, View } from 'react-native';

export function PlatformTag() {
  const label = Platform.select({
    web: 'Web Dimension',
    ios: 'iOS Dimension',
    android: 'Android Dimension',
    default: 'Expo Dimension',
  });

  return (
    <View style={styles.box}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: '#2A164A' },
  text: { color: '#FFB38A', fontWeight: '700', fontSize: 12 },
});