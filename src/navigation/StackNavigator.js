import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AboutScreen } from "../screens/AboutScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { ProductsScreen } from "../screens/ProductsScreen";
import { SingleProductScreen } from "../screens/SingleProductScreen";
import { FlappyBirdScreen } from "../screens/FlappyBirdScreen";

const Stack = createNativeStackNavigator();

export const ProfileStackNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{headerShown: false}} initialRouteName="Settings">
            <Stack.Screen name = "Profile" component={ProfileScreen} />
            <Stack.Screen name = "Settings" component={SettingsScreen} />
        </Stack.Navigator>
    )
}

export const InformationStackNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name = "About" component={AboutScreen} />
        </Stack.Navigator>
    )
}

export const ProductsStackNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name = "Products" component={ProductsScreen} />
            <Stack.Screen name = "SingleProductScreen" component={SingleProductScreen} />
        </Stack.Navigator>
    )
}


export const FlappyBirdStackNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name = "FlappyBird" component={FlappyBirdScreen} />
        </Stack.Navigator>
    )
}


