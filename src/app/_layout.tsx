import { Stack } from 'expo-router';
import { AuthProvider } from '../context/auth-context';
import { SPIDEY_THEME } from '../theme/spider-theme';

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: SPIDEY_THEME.surface },
          headerTintColor: SPIDEY_THEME.accentSoft,
          headerTitleStyle: { fontWeight: '800' },
          contentStyle: { backgroundColor: SPIDEY_THEME.bg },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Spider-Verse HQ' }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="heroes/index" options={{ title: 'Heroes Roster' }} />
        <Stack.Screen name="heroes/[id]" options={{ title: 'Hero File' }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: 'modal', title: 'Web-Shooter Alert' }}
        />
      </Stack>
    </AuthProvider>
  );
}