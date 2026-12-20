import { colors } from "@/app/constants/colors";
import { StyleSheet, View } from "react-native";

export default function Divider() {
  return (
    <View style={styles.root}>
      
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    width: "85%",

  },
});