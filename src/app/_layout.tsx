
import { Stack } from 'expo-router';
import { PrayerProvider } from '../context/PrayerContext';

export default function RootLayout() {
  return (
    <PrayerProvider>
      <Stack>
        <Stack.Screen
          name="tabs"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="quran"
          options={{
            title: 'The Holy Quran',
            headerTintColor: '#123C32',
          }}
        />

        <Stack.Screen
          name="reader"
          options={{
            title: 'Quran Reader',
            headerTintColor: '#123C32',
          }}
        />

        <Stack.Screen
          name="prayer-times"
          options={{
            title: 'Prayer Times',
            headerTintColor: '#123C32',
          }}
        />
      </Stack>
    </PrayerProvider>
  );
}
