import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SafetyModule from './src/modules/safety/SafetyModule';

const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL || null;
const userId = process.env.EXPO_PUBLIC_USER_ID || null;

export default function App() {
  return (
    <SafeAreaProvider>
      <SafetyModule apiBaseUrl={apiBaseUrl} userId={userId} />
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
