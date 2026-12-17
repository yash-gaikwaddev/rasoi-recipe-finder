// ProfileScreen.js - user info, favourite count, app info and logout.
import React from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../components/AppButton';
import { recipes } from '../data/recipes';
import { useApp } from '../utils/AppContext';
import commonStyles from '../styles/commonStyles';
import styles from '../styles/profileStyles';

function InfoRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  const { user, favoriteIds, logOut } = useApp();

  // Ask for confirmation before logging out.
  function confirmLogout() {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: logOut },
    ]);
  }

  return (
    <SafeAreaView style={commonStyles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your activity</Text>
          <InfoRow label="Favorite recipes" value={favoriteIds.length} />
          <InfoRow label="Recipes in RASOI" value={recipes.length} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>About RASOI</Text>
          <InfoRow label="Version" value="1.0.0" />
          <InfoRow label="Built with" value="React Native + Expo" />
          <InfoRow label="Data storage" value="Firebase + phone cache" />
        </View>

        <AppButton title="Log Out" variant="danger" onPress={confirmLogout} style={styles.logoutButton} />
      </ScrollView>
    </SafeAreaView>
  );
}
