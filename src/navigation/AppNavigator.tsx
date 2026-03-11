import { useEffect } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DetailsScreen from '../screens/DetailsScreen';
import HomeIcon from '../assets/icons/home.svg';
import ProfileIcon from '../assets/icons/profile.svg';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadFavorites } from '../store/slices/placesSlice';
import { useColors } from '../theme';
import type { RootStackParamList, TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function TabsNavigator() {
  const dispatch = useAppDispatch();
  const favCount = useAppSelector((s) => s.places.favorites.length);
  const c = useColors();

  useEffect(() => {
    dispatch(loadFavorites());
  }, [dispatch]);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: c.headerBg },
        headerTintColor: c.headerTint,
        headerShadowVisible: false,
        tabBarStyle: {
          backgroundColor: c.tabBarBg,
          borderTopColor: "transparent",
        },
        tabBarActiveTintColor: c.accent,
        tabBarInactiveTintColor: c.textPrimary,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ size, color }) => {
            return <HomeIcon width={size} height={size} color={color} />
          },
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ size, color }) => {
            return <ProfileIcon width={size} height={size} color={color} />;
          },
          tabBarBadge: favCount > 0 ? favCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: c.accent,
            color: "#ffffff",
            fontSize: 11,
            fontWeight: '600',
          },
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const c = useColors();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tabs"
        component={TabsNavigator}
        options={{ headerShown: false, headerBackTitle: ' '}}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{
          title: 'Details',
          headerBackButtonDisplayMode: 'minimal',
          headerStyle: { backgroundColor: c.headerBg },
          headerTintColor: c.headerTint,
          contentStyle: { backgroundColor: c.headerBg },
        }}
      />
    </Stack.Navigator>
  );
}
