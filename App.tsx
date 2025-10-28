import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MovieListScreen from './src/screens/MovieListScreen';
import MovieDetailScreen from './src/screens/MovieDetailScreen';
import SongListScreen from './src/screens/SongListScreen';
import SongDetailScreen from './src/screens/SongDetailScreen';

export type RootStackParamList = {
  MovieList: undefined;
  MovieDetail: { id: string; title?: string };
  SongList: undefined;
  SongDetail: { id: string; title?: string };
};

export type TabParamList = {
  MoviesTab: undefined;
  SongsTab: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function MoviesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MovieList"
        component={MovieListScreen}
        options={{ title: 'Movies' }}
      />
      <Stack.Screen
        name="MovieDetail"
        component={MovieDetailScreen}
        options={({ route }) => ({ title: route.params?.title || 'Detail' })}
      />
    </Stack.Navigator>
  );
}

function SongsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="SongList"
        component={SongListScreen}
        options={{ title: 'Songs' }}
      />
      <Stack.Screen
        name="SongDetail"
        component={SongDetailScreen}
        options={({ route }) => ({ title: route.params?.title || 'Detail' })}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#1F2937',
            borderTopColor: '#374151',
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          tabBarActiveTintColor: '#60A5FA',
          tabBarInactiveTintColor: '#6B7280',
          tabBarShowLabel: false,
        }}
      >
        <Tab.Screen
          name="MoviesTab"
          component={MoviesStack}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: focused ? '#1E3A8A' : 'transparent',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                {/* 🎬 Ionicons: gunakan nama ikon Ionicons */}
                <Icon
                  name={focused ? 'film' : 'film-outline'}
                  size={26}
                  color={color}
                />
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="SongsTab"
          component={SongsStack}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: focused ? '#1E3A8A' : 'transparent',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                {/* 🎵 Ionicons: gunakan ikon musik */}
                <Icon
                  name={focused ? 'musical-notes' : 'musical-notes-outline'}
                  size={26}
                  color={color}
                />
              </View>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
