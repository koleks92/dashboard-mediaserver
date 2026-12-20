import { StyleSheet, View } from "react-native";
import { rfs } from "../../../../util/responsiveFontSizing";
import { colors } from "@/app/constants/colors";
import { Icon, IconName } from "../icons/icons";
import CustomText from "../UI/CustomText";

type SystemCardSingleProps = {
  icon: IconName;
  name: string;
  value: string;
};

export default function SystemCardSingle({
  icon,
  name,
  value,
}: SystemCardSingleProps) {
  return (
    <View style={styles.root}>
      <View style={styles.iconView}>
        <Icon name={icon} size={rfs(24)} color={colors.mint} />
      </View>
      <View style={styles.textView}>
        <CustomText muted >{name}</CustomText>
        <CustomText mono bold>{value}</CustomText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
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
});
