import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

// Auth Screens
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';

// Main Screens
import HomeScreen from '../screens/Home/HomeScreen';
import ArticleListScreen from '../screens/Articles/ArticleListScreen';
import ArticleDetailScreen from '../screens/Articles/ArticleDetailScreen';
import CreateArticleScreen from '../screens/Articles/CreateArticleScreen';
import EditArticleScreen from '../screens/Articles/EditArticleScreen';
import PublishScreen from '../screens/Publish/PublishScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import SettingsScreen from '../screens/Settings/SettingsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Auth Stack Navigator
const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
  </Stack.Navigator>
);

// Articles Stack Navigator
const ArticlesStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="ArticleList"
      component={ArticleListScreen}
      options={{ title: 'My Articles' }}
    />
    <Stack.Screen
      name="ArticleDetail"
      component={ArticleDetailScreen}
      options={{ title: 'Article Details' }}
    />
    <Stack.Screen
      name="CreateArticle"
      component={CreateArticleScreen}
      options={{ title: 'New Article' }}
    />
    <Stack.Screen
      name="EditArticle"
      component={EditArticleScreen}
      options={{ title: 'Edit Article' }}
    />
  </Stack.Navigator>
);

// Profile Stack Navigator
const ProfileStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="ProfileMain"
      component={ProfileScreen}
      options={{ title: 'Profile' }}
    />
    <Stack.Screen
      name="Settings"
      component={SettingsScreen}
      options={{ title: 'Settings' }}
    />
  </Stack.Navigator>
);

// Main Tab Navigator
const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      tabBarActiveTintColor: '#6200EE',
      tabBarInactiveTintColor: 'gray',
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="home" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Articles"
      component={ArticlesStack}
      options={{
        headerShown: false,
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="file-document-multiple" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Publish"
      component={PublishScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="publish" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileStack}
      options={{
        headerShown: false,
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="account" size={size} color={color} />
        ),
      }}
    />
  </Tab.Navigator>
);

// Main App Navigator
const AppNavigator = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null; // Or a loading screen
  }

  return isAuthenticated ? <MainTabs /> : <AuthStack />;
};

export default AppNavigator;
