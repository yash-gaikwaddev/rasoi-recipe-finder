// AuthScreen.js - one screen that works as BOTH Login and Sign up (toggle at the bottom).
// Login and sign up are handled by Firebase Authentication (see utils/AppContext.js).
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import { useApp } from '../utils/AppContext';
import { validateEmail, validateName, validatePassword } from '../utils/validation';
import commonStyles from '../styles/commonStyles';
import styles from '../styles/authStyles';

export default function AuthScreen() {
  const { logIn, signUp } = useApp();
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});   // e.g. { email: '...', password: '...' }
  const [formError, setFormError] = useState('');

  async function handleSubmit() {
    // 1. Check every field first.
    const newErrors = {
      name: isSignUp ? validateName(name) : '',
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setErrors(newErrors);
    setFormError('');
    if (newErrors.name || newErrors.email || newErrors.password) return; // stop if any error

    // 2. Ask the context to log in / sign up.
    const result = isSignUp ? await signUp(name, email, password) : await logIn(email, password);
    if (!result.ok) setFormError(result.message);
    // On success the user becomes "logged in" and the navigator switches screens automatically.
  }

  function switchMode() {
    setIsSignUp(!isSignUp);
    setErrors({});
    setFormError('');
  }

  return (
    <SafeAreaView style={commonStyles.screen}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.logo}>🍲</Text>
          <Text style={styles.appName}>RASOI</Text>
          <Text style={styles.tagline}>Find. Cook. Enjoy.</Text>

          <Text style={styles.heading}>{isSignUp ? 'Create your account' : 'Welcome back'}</Text>

          {isSignUp && (
            <AppInput label="Name" value={name} onChangeText={setName} placeholder="Your name" error={errors.name} />
          )}
          <AppInput
            label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com"
            keyboardType="email-address" autoCapitalize="none" autoCorrect={false} error={errors.email}
          />
          <AppInput
            label="Password" value={password} onChangeText={setPassword} placeholder="At least 6 characters"
            secureTextEntry error={errors.password}
          />

          {formError ? <Text style={styles.formError}>{formError}</Text> : null}

          <AppButton title={isSignUp ? 'Sign Up' : 'Log In'} onPress={handleSubmit} />

          <View style={styles.switchRow}>
            <Text style={styles.switchText}>{isSignUp ? 'Already have an account? ' : "Don't have an account? "}</Text>
            <Pressable onPress={switchMode} hitSlop={10}>
              <Text style={styles.switchLink}>{isSignUp ? 'Log In' : 'Sign Up'}</Text>
            </Pressable>
          </View>
          <Text style={styles.demoNote}>Secure login powered by Firebase.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
