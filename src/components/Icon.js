import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export const Icon = (props) => {
    return(
        <View style={styles.iconContainer}>
            <View style={styles.icon} >
                <MaterialCommunityIcons
                name={props.name}
                size={props.size}
                color={props.color}
                />
            </View>
            <Text style={styles.iconText}>{props.iconText}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    iconContainer: {
        width: 90,
        height: 60,
        alignItems: "center",
    },
    icon: {
        backgroundColor: "#384053",
        width: 100,
        height: 100,
        justifyContent: "center",
        borderRadius: 50,
        alignItems: "center",
    },
    iconText: {
        fontSize: 18,
        fontWeight: "bold",
    }
})
