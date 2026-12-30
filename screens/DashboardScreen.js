import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function DashboardScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.pill}>NIGHT WATCH</Text>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.copy}>
          Swipe from the left edge or use the controls below to drift across the drawer.
        </Text>
        <Pressable
          style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
          onPress={() => navigation.toggleDrawer()}
        >
          <Text style={styles.primaryText}>Toggle Drawer</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.secondaryBtn, pressed && styles.pressed]}
          onPress={() => navigation.jumpTo('Settings')}
        >
          <Text style={styles.secondaryText}>Jump to Settings</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D1326',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#17213E',
    borderRadius: 26,
    borderWidth: 1,
    borderColor: 'rgba(242, 201, 125, 0.35)',
    padding: 28,
    gap: 14,
  },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(242, 201, 125, 0.14)',
    color: '#F2C97D',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  title: {
    color: '#E6ECFF',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  copy: {
    color: '#A7B5D9',
    fontSize: 15,
    lineHeight: 23,
  },
  primaryBtn: {
    marginTop: 6,
    backgroundColor: '#F2C97D',
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
  },
  primaryText: {
    color: '#0D1326',
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryBtn: {
    backgroundColor: '#23345F',
    borderWidth: 1,
    borderColor: '#8BC5FF',
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
  },
  secondaryText: {
    color: '#E6ECFF',
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.86,
  },
});