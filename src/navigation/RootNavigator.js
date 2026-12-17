// RootNavigator.js - decides what the user sees:
//   still loading saved data -> spinner
//   not logged in            -> AuthScreen (login / sign up)
//   logged in                -> tabs + detail screens
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import AuthScreen from '../screens/AuthScreen';
import RecipeDetailsScreen from '../screens/RecipeDetailsScreen';
import CategoryRecipesScreen from '../screens/CategoryRecipesScreen';
import { useApp } from '../utils/AppContext';
import { colors } from '../styles/theme';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { user, loading } = useApp();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      {user ? (
        <>
          <Stack.Screen name="Tabs" component={TabNavigator} />
          <Stack.Screen name="RecipeDetails" component={RecipeDetailsScreen} />
          <Stack.Screen name="CategoryRecipes" component={CategoryRecipesScreen} />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthScreen} />
      )}
    </Stack.Navigator>
  );
}
