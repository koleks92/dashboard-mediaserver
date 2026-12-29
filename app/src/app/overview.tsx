import { StyleSheet, View } from "react-native";
import ScreenView from "./components/UI/ScreenView";
import CustomText from "./components/UI/CustomText";
import TopBar from "./components/UI/TopBar";
import { useDashboard } from "./context/DashboardContext";
import StatusBar from "./components/UI/StautsBar";
import TitleBar from "./components/UI/TitleBar";
import * as Device from "expo-device";
import SquareCards from "./components/overview/SquareCards";
import { sizes } from "./constants/sizes";
import TitleCard from "./components/UI/TitleCard";
import SystemCards from "./components/overview/SystemCards";
import StorageCards from "./components/overview/StorageCards";

export default function Overview() {
  const { loading, error, onRefreshHandler, systemStatus, serverStatus } =
    useDashboard();

  // Greeting
  const greeting = "Hello, " + Device.deviceName;

  if (loading || !systemStatus || !serverStatus) {
    return (
      <ScreenView>
        <CustomText>Loading...</CustomText>
      </ScreenView>
    );
  }

  if (error) {
    return (
      <ScreenView>
        <CustomText>Error: {error}</CustomText>
      </ScreenView>
    );
  }

  return (
    <ScreenView>
      <TopBar hostname={systemStatus.hostname} onRefresh={onRefreshHandler} />
      <StatusBar
        status={serverStatus.status === "ok"}
        ip={systemStatus.ip}
        lastUpdated={systemStatus.lastUpdated}
      />
      <TitleBar title="OVERVIEW" titleBig={greeting} />
      <View style={styles.squareCards}>
        <SquareCards type="cpu" />
        <SquareCards type="mem" />
      </View>
      <View style={styles.wideCards}>
        <TitleCard>System</TitleCard>
        <SystemCards />
      </View>
      <View style={styles.wideCards}>
        <TitleCard>Storage</TitleCard>
        <StorageCards />
      </View>
    </ScreenView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  squareCards: {
    flexDirection: "row",
    gap: sizes.gap,
  },
  wideCards: {
    marginTop: 16,
    gap: sizes.gapSmall,
  },
});
