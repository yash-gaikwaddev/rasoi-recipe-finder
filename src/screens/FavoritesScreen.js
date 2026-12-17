// FavoritesScreen.js - recipes the user bookmarked, with a remove button.
import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RecipeCard from '../components/RecipeCard';
import AppButton from '../components/AppButton';
import EmptyState from '../components/EmptyState';
import { recipes } from '../data/recipes';
import { useApp } from '../utils/AppContext';
import commonStyles from '../styles/commonStyles';
import { spacing } from '../styles/theme';

export default function FavoritesScreen({ navigation }) {
  const { favoriteIds, toggleFavorite } = useApp();
  const favoriteRecipes = recipes.filter((recipe) => favoriteIds.includes(recipe.id));

  return (
    <SafeAreaView style={commonStyles.screen} edges={['top']}>
      <View style={{ padding: spacing.md }}>
        <Text style={commonStyles.title}>My Favorites</Text>
        <Text style={commonStyles.mutedText}>{favoriteRecipes.length} saved recipe{favoriteRecipes.length === 1 ? '' : 's'}</Text>
      </View>
      <FlatList
        data={favoriteRecipes}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingHorizontal: spacing.md, paddingBottom: spacing.xl, flexGrow: 1 }}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            onPress={() => navigation.navigate('RecipeDetails', { recipeId: item.id })}
            rightAction={
              <AppButton
                title="Remove from Favorites"
                variant="danger"
                onPress={() => toggleFavorite(item.id)}
                style={{ marginTop: spacing.sm, minHeight: 44 }}
              />
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState
            emoji="💔"
            title="No favorites yet"
            message="Tap “Add to Favorites” on any recipe and it will show up here."
            buttonTitle="Find recipes"
            onButtonPress={() => navigation.navigate('Search')}
          />
        }
      />
    </SafeAreaView>
  );
}
