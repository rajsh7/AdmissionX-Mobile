import React from 'react';
import { Tabs } from 'expo-router';
import { Home, Search, Headphones, Heart, User } from 'lucide-react-native';
import { useColorScheme } from '@/components/useColorScheme';
import { Pressable, StyleSheet } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  
  // Premium Red, Gray and White Colors
  const activeColor = '#D30000'; // Crimson Red
  const inactiveColor = '#8E8E93'; // Gray
  const backgroundColor = '#ffffff'; // White background

  const CustomTabButton = (props: any) => {
    const { accessibilityState, children, onPress } = props;
    const focused = accessibilityState?.selected;
    
    return (
      <Pressable
        onPress={onPress}
        style={[
          styles.tabButton,
          focused && styles.tabButtonActive
        ]}
      >
        {children}
      </Pressable>
    );
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
        headerShown: false, // Custom headers in screens
        tabBarStyle: {
          backgroundColor: backgroundColor,
          borderTopWidth: 1,
          borderTopColor: '#f1f5f9',
          height: 68,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarButton: (props) => <CustomTabButton {...props} />,
          tabBarIcon: ({ color }) => (
            <Home size={20} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Explore',
          tabBarButton: (props) => <CustomTabButton {...props} />,
          tabBarIcon: ({ color }) => (
            <Search size={20} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="applications"
        options={{
          title: 'Counselling',
          tabBarButton: (props) => <CustomTabButton {...props} />,
          tabBarIcon: ({ color }) => (
            <Headphones size={20} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Saved',
          tabBarButton: (props) => <CustomTabButton {...props} />,
          tabBarIcon: ({ color }) => (
            <Heart size={20} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarButton: (props) => <CustomTabButton {...props} />,
          tabBarIcon: ({ color }) => (
            <User size={20} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    paddingVertical: 2,
  },
  tabButtonActive: {
    borderWidth: 1,
    borderColor: '#D30000',
    borderRadius: 14,
    backgroundColor: '#ffffff',
    marginHorizontal: 8,
    marginVertical: 4,
    paddingHorizontal: 8,
  }
});
