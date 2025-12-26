import { Tabs } from 'expo-router';
import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Platform } from 'react-native';

const TabBarIcon = ({ name, color }: { name: React.ComponentProps<typeof MaterialCommunityIcons>['name']; color: string }) => {
  return <MaterialCommunityIcons size={28} style={{ marginBottom: -3 }} name={name} color={color} />;
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#00e5ff',
        tabBarInactiveTintColor: '#a0a0a0',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(15, 20, 25, 0.8)',
          borderTopColor: 'rgba(0, 229, 255, 0.2)',
          borderTopWidth: 1,
          paddingTop: 5,
          height: Platform.OS === 'ios' ? 80 : 60,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: 'bold',
          letterSpacing: 1,
        }
      }}>
      <Tabs.Screen
        name="status"
        options={{
          title: 'STATUS',
          tabBarIcon: ({ color }) => <TabBarIcon name="account" color={color} />,
        }}
      />
      <Tabs.Screen
        name="skills"
        options={{
          title: 'SKILLS',
          tabBarIcon: ({ color }) => <TabBarIcon name="sword" color={color} />,
        }}
      />
      <Tabs.Screen
        name="questlog"
        options={{
          title: 'QUESTS',
          tabBarIcon: ({ color }) => <TabBarIcon name="format-list-checks" color={color} />,
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: 'ITEMS',
          tabBarIcon: ({ color }) => <TabBarIcon name="backpack" color={color} />,
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: 'SHOP',
          tabBarIcon: ({ color }) => <TabBarIcon name="storefront" color={color} />,
        }}
      />
    </Tabs>
  );
}
