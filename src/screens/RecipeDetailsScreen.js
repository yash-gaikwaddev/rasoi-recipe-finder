// RecipeDetailsScreen.js - full recipe: image, info, ingredients, steps, favourite button.
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import RecipeImage from '../components/RecipeImage';
import AppButton from '../components/AppButton';
import EmptyState from '../components/EmptyState';
import { useApp } from '../utils/AppContext';
import { formatTime, getRecipeById } from '../utils/helpers';
import commonStyles from '../styles/commonStyles';
import { colors, spacing } from '../styles/theme';
import styles from '../styles/detailsStyles';

export default function RecipeDetailsScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite } = useApp();
  const recipe = getRecipeById(route.params.recipeId);

  if (!recipe) {
    return <EmptyState emoji="😕" title="Recipe not found" message="This recipe does not exist." buttonTitle="Go back" onButtonPress={() => navigation.goBack()} />;
  }

  const favorite = isFavorite(recipe.id);
  const infoItems = [
    { label: 'Preparation', value: formatTime(recipe.prepTime) },
    { label: 'Cooking', value: formatTime(recipe.cookTime) },
    { label: 'Difficulty', value: recipe.difficulty },
    { label: 'Servings', value: `${recipe.servings} people` },
  ];

  return (
    <View style={commonStyles.screen}>
      <ScrollView contentContainerStyle={{ paddingBottom: spacing.xl + insets.bottom }}>
        <RecipeImage recipe={recipe} style={styles.image} emojiSize={96} />

        <View style={styles.sheet}>
          <View style={styles.titleRow}>
            <Text style={styles.name}>{recipe.name}</Text>
            <View style={[styles.vegBadge, { backgroundColor: recipe.isVeg ? colors.success : colors.error }]}>
              <Text style={styles.vegBadgeText}>{recipe.isVeg ? 'Veg' : 'Non-Veg'}</Text>
            </View>
          </View>
          <Text style={styles.category}>{recipe.category}</Text>
          <Text style={styles.description}>{recipe.description}</Text>

          <View style={styles.infoGrid}>
            {infoItems.map((item) => (
              <View key={item.label} style={styles.infoBox}>
                <Text style={styles.infoLabel}>{item.label}</Text>
                <Text style={styles.infoValue}>{item.value}</Text>
              </View>
            ))}
          </View>

          <AppButton
            title={favorite ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
            variant={favorite ? 'outline' : 'primary'}
            onPress={() => toggleFavorite(recipe.id)}
            style={{ marginTop: spacing.lg }}
          />

          <Text style={styles.sectionTitle}>Ingredients</Text>
          {recipe.ingredients.map((ingredient, index) => (
            <View key={index} style={styles.ingredientRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.ingredientText}>{ingredient}</Text>
            </View>
          ))}

          <Text style={styles.sectionTitle}>Instructions</Text>
          {recipe.steps.map((step, index) => (
            <View key={index} style={styles.stepRow}>
              <View style={styles.stepNumber}><Text style={styles.stepNumberText}>{index + 1}</Text></View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Back button floats on top of the image, below the status bar */}
      <Pressable onPress={() => navigation.goBack()} style={[styles.backButton, { top: insets.top + spacing.sm }]}>
        <Text style={styles.backText}>←</Text>
      </Pressable>
    </View>
  );
}
