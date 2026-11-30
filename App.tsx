import { StatusBar } from "expo-status-bar";

import HomeScreen from "./src/screens/HomeScreen";
import { CustomAlertProvider } from "./src/components/CustomAlertProvider";
import { SettingsProvider } from "./src/contexts/SettingsContext";

export default function App() {
  return (
    <CustomAlertProvider>
      <SettingsProvider>
        <StatusBar style="dark" />
        <HomeScreen />
      </SettingsProvider>
    </CustomAlertProvider>
  );
}
