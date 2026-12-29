import { StyleSheet, View } from "react-native";
import CardMain from "../cards/CardMain";
import Divider from "../extra/Divider";
import { sizes } from "@/app/constants/sizes";
import { useDashboard } from "@/app/context/DashboardContext";
import StorageCardSingle from "./StorageCardSingle";

export default function StorageCards() {
  const { systemStatus } = useDashboard();


  return (
    <CardMain>
      <View style={styles.root}>
        <StorageCardSingle
          icon="hard-drive"
          name="System"
          mount={systemStatus?.disks[0].mount || "Unknown"}
          used={systemStatus?.disks[0].used || 0}
          total={systemStatus?.disks[0].total || 0}
        />
        <Divider />
        <StorageCardSingle
          icon="hard-drive"
          name="Media"
          mount={systemStatus?.disks[1].mount || "Unknown"}
          used={systemStatus?.disks[1].used || 0}
          total={systemStatus?.disks[1].total || 0}
        />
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
