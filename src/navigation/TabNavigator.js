import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { ProfileStackNavigator, InformationStackNavigator } from "./StackNavigator";

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
    return (
        <Tab.Navigator
        tabBarOptions={{
            activeTintColor: "blue",
            inactiveTintColor: "gray",
        }}
        screenOptions={{headerShown: false}}
        >
            <Tab.Screen
            name = "Information"
            component = {InformationStackNavigator}
            options={{
                tabBarLabel: "Information",
                tabBarIcon: ({color}) => (
                    <MaterialCommunityIcons name="information" size={25} color={color} />
                )
            }}
            />
            <Tab.Screen
            name = "Profile"
            component = {ProfileStackNavigator}
            options={{
                tabBarLabel: "Profile",
                tabBarIcon: ({color}) => (
                    <MaterialCommunityIcons name="face-man-profile" size={25} color={color} />
                )
            }}
            />
        </Tab.Navigator>
    )
}