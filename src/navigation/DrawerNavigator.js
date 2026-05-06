import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { AboutScreen } from "../screens/AboutScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { SettingsScreen } from "../screens/SettingsScreen";


const Drawer = createDrawerNavigator();

export const DrawerNavigator = () => {
  return(
    <Drawer.Navigator>
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
      <Drawer.Screen name="About" component={AboutScreen} />
    </Drawer.Navigator>
  )
}