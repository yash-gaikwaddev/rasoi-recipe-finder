// CategoryRecipesScreen.js - all recipes of one category (opened from Home).
import React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RecipeCard from '../components/RecipeCard';
import EmptyState from '../components/EmptyState';
import { recipes } from '../data/recipes';
import { filterRecipes } from '../utils/searchRecipes';
import commonStyles from '../styles/commonStyles';
import { spacing, colors } from '../styles/theme';

export default function CategoryRecipesScreen({ navigation, route }) {
  const { category } = route.params;
  const results = filterRecipes(recipes, { category });

  return (
    <SafeAreaView style={commonStyles.screen} edges={['top']}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: spacing.md }}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={{ width: 44, height: 44, justifyContent: 'center' }}>
          <Text style={{ fontSize: 26, color: colors.text }}>←</Text>
        </Pressable>
        <View>
          <Text style={commonStyles.title}>{category}</Text>
          <Text style={commonStyles.mutedText}>{results.length} recipes</Text>
        </View>
      </View>
      <FlatList
        data={results}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingHorizontal: spacing.md, paddingBottom: spacing.xl }}
        renderItem={({ item }) => (
          <RecipeCard recipe={item} onPress={() => navigation.navigate('RecipeDetails', { recipeId: item.id })} />
        )}
        ListEmptyComponent={<EmptyState emoji="🍽️" title="Nothing here yet" message="No recipes in this category." />}
      />
    </SafeAreaView>
  );
}
