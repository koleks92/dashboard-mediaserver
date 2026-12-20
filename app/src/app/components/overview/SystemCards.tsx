import { StyleSheet, View } from "react-native";
import CardMain from "../cards/CardMain";
import SystemCardSingle from "./SystemCardSingle";
import Divider from "../extra/Divider";
import { sizes } from "@/app/constants/sizes";
import { useDashboard } from "@/app/context/DashboardContext";


export default function SystemCards() {
  const { systemStatus } = useDashboard();


  return (
    <CardMain>
      <View style={styles.root}>
        {/* Hostname */}
        <SystemCardSingle icon="server" name="Hostname" value={systemStatus?.hostname || "unknown"} />
        <Divider />
        {/* Temeprature CPU*/}
        <SystemCardSingle icon="thermometer" name="Temperature" value={systemStatus?.cpuTemp + "°C"} />
        <Divider />
        {/* Network */}
        <SystemCardSingle icon="wifi" name="Network" value={systemStatus?.netType + " " + systemStatus?.netSpeed || "unknown"} />
      </View>
    </CardMain>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: "flex-end",
    gap: sizes.gap / 2,
  },
});
