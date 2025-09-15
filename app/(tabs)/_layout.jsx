import { Stack,Tabs } from "expo-router";
import { View,Text } from  "react-native";
import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import {COLORS} from "../../constants/colors";
import { Redirect } from "expo-router";
import { useState } from "react";
const TabsLayout = () => {
    const { isSignedIn,isLoaded } = useAuth();
    if(!isLoaded) return null;
    if(!isSignedIn) {
        return <Redirect href="/(auth)/signin" />;
    }
  return (
    <Tabs screenOptions={{ 
      headerShown: false, 
      tabBarActiveTintColor: COLORS.primary,
      tabBarInactiveTintColor: COLORS.textLight,
      tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 80,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
       }}
        >
      <Tabs.Screen
        name='index'
        options={{
          title: "Recipes",
          tabBarIcon:({color, size}) => <Ionicons name="restaurant" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name='search'
        options={{
          title: "Search",
          tabBarIcon:({color, size}) => <Ionicons name="search" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name='favourites'
        options={{
          title: "Favourites",
          tabBarIcon:({color, size}) => <Ionicons name="heart" color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}

export default TabsLayout;