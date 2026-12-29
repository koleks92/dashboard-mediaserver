import { StyleSheet, View } from "react-native";
import { Icon, IconName } from "../icons/icons";
import { rfs } from "../../../../util/responsiveFontSizing";
import { colors } from "@/app/constants/colors";
import CustomText from "../UI/CustomText";
import { formatBytes } from "../../../../util/formatBytes";


type StorageCardSingleProps = {
  icon: IconName;
  name: string;
  mount: string;
  used: number;
  total: number;
};

export default function StorageCardSingle({
  icon,
  name,
  mount,
  used,
  total,
}: StorageCardSingleProps) {
  return (
    <View style={styles.root}>
      <View style={styles.infoView}>
        <View style={styles.iconView}>
          <Icon name={icon} size={rfs(24)} color={colors.mint} />
        </View>
        <View style={styles.textView}>
          <View>
            <CustomText mono bold>{name}</CustomText>
            <CustomText m muted>{mount}</CustomText>
          </View>
          <View style={styles.valuesView}>
            <CustomText mono bold>{formatBytes(used)}</CustomText>
            <CustomText m muted>used of {formatBytes(total)}</CustomText>
          </View>
        </View>
      </View>

      <View style={styles.barView}>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: "column",
    width: "100%"
  },
  infoView: {
    alignItems: "center",
    flexDirection: "row",
  },
  iconView: {
    backgroundColor: colors.activeCard,
    borderRadius: rfs(12),
    padding: 10,
  },
  textView: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  valuesView: {
    alignItems: "flex-end"
  },
  barView: {
    
  }
});
