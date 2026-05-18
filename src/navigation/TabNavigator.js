import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { ProfileStackNavigator, InformationStackNavigator, ProductsStackNavigator } from "./StackNavigator";

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
    return (
        <Tab.Navigator
        screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: "blue",
            tabBarInactiveTintColor: "gray",
        }}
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
            <Tab.Screen
            name = "Products"
            component = {ProductsStackNavigator}
            options={{
                tabBarLabel: "Products",
                tabBarIcon: ({color}) => (
                    <MaterialCommunityIcons name="shopping" size={25} color={color} />
                )
            }}
            />
        </Tab.Navigator>
    )
}