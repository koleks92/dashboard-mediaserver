import { StyleSheet, View } from "react-native";
import CardMain from "../cards/CardMain";
import SystemCardSingle from "./SystemCardSingle";

export default function SystemCards() {
    return (
        <CardMain>
            {/* Hostname */}
            <SystemCardSingle icon="server" name="Hostname" value="Test"/>
            {/* Temeprature CPU*/}
            {/* Network */}
        </CardMain>
    )
}

const styles = StyleSheet.create( {
    root: {

    }
})