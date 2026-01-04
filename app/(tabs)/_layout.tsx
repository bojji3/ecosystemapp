// app/(tabs)/_layout.tsx - Animated Minimalist
import Colors from '@/constants/Colors';
import { Tabs } from 'expo-router';
import {
  AlertTriangle,
  Home,
  Home as HomeIcon,
  Package,
  User
} from 'lucide-react-native';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

export default function TabLayout() {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const animateIcon = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const TabIcon = ({ focused, icon: Icon, color }: any) => {
    const iconScale = useRef(new Animated.Value(1)).current;

    useEffect(() => {
      if (focused) {
        Animated.spring(iconScale, {
          toValue: 1.1,
          friction: 3,
          tension: 40,
          useNativeDriver: true,
        }).start();
      } else {
        Animated.spring(iconScale, {
          toValue: 1,
          friction: 3,
          tension: 40,
          useNativeDriver: true,
        }).start();
      }
    }, [focused]);

    return (
      <Animated.View 
        style={[
          styles.iconContainer, 
          focused && styles.iconContainerActive,
          { transform: [{ scale: iconScale }] }
        ]}
      >
        <Icon 
          size={20} 
          color={focused ? color : Colors.textSecondary}
          strokeWidth={focused ? 2.2 : 1.8}
        />
        {focused && <View style={[styles.activeIndicator, { backgroundColor: color }]} />}
      </Animated.View>
    );
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          height: 72,
          paddingBottom: 10,
          paddingTop: 10,
          elevation: 0,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -1 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
        },
        headerShown: false,
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '500',
          marginTop: 4,
          letterSpacing: -0.2,
        },
        tabBarIconStyle: {
          marginTop: 2,
        },
      }}>
      
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              focused={focused} 
              icon={Home} 
              color={Colors.primary}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="alerts"
        options={{
          title: 'Alerts',
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              focused={focused} 
              icon={AlertTriangle} 
              color={Colors.warning}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="share"
        options={{
          title: 'Share',
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              focused={focused} 
              icon={Package} 
              color={Colors.success}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="shelter"
        options={{
          title: 'Shelter',
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              focused={focused} 
              icon={HomeIcon} 
              color={Colors.info}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              focused={focused} 
              icon={User} 
              color={Colors.secondary}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  iconContainerActive: {
    backgroundColor: 'rgba(37, 99, 235, 0.05)',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -6,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
});