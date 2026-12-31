import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#190D2E' },
        headerTintColor: '#FFB38A',
      }}
    >
      <Stack.Screen name="login" options={{ title: 'Spider Pass Login' }} />
      <Stack.Screen name="register" options={{ title: 'Join Society' }} />
      <Stack.Screen name="forgot-password" options={{ title: 'Reset Web-Key' }} />
    </Stack>
  );
}