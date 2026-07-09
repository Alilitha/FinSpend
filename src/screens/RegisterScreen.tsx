import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { Colors } from '../constants';
import { authService } from '../services/api';

type RegisterScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Register'>;

const RegisterScreen = () => {
  const navigation = useNavigation<RegisterScreenNavigationProp>();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: 'John',
    surname: 'Doe',
    idNumber: '9001049818080',
    phoneNumber: '0821234567',
    email: 'john@example.com',
    password: 'password123',
    confirmPassword: 'password123',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleRegister = async () => {
    console.log('🟢 Register button pressed!');
    
    // Validation
    if (!formData.name || !formData.surname || !formData.idNumber || 
        !formData.phoneNumber || !formData.email || !formData.password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    console.log('⏳ Sending registration request...');

    try {
      // Prepare registration data
      const registerData = {
        name: formData.name,
        surname: formData.surname,
        id_number: formData.idNumber,
        phone_number: formData.phoneNumber,
        email: formData.email,
        password: formData.password,
      };

      console.log('📤 Register data:', { ...registerData, password: '****' });

      // Call the registration API
      const response = await authService.register(registerData);
      
      console.log('📥 Registration response:', response);

      // ✅ SUCCESS - Registration worked
      if (response.success) {
        console.log('✅ Registration successful!');

        // Send OTP to phone
        console.log('📱 Sending OTP to:', formData.phoneNumber);
        const otpResponse = await authService.sendOTP(formData.phoneNumber);
        console.log('📥 OTP response:', otpResponse);

        if (otpResponse.success) {
          console.log('✅ OTP sent successfully! Navigating to OTP screen...');
          
          // ✅ FIX: Navigate IMMEDIATELY - not inside Alert callback
          try {
            navigation.navigate('OTPVerification', {
              phoneNumber: formData.phoneNumber,
              email: formData.email,
              password: formData.password,
              name: formData.name,
              surname: formData.surname,
              idNumber: formData.idNumber,
            });
            console.log('✅ Navigation to OTP screen executed!');
          } catch (navError) {
            console.error('❌ Navigation error:', navError);
          }

          // Show a friendly alert that doesn't block navigation
          Alert.alert(
            '📱 OTP Sent!',
            `We've sent a 6-digit code to ${formData.phoneNumber}. Please check your phone.`
          );
        } else {
          // OTP failed but registration succeeded
          Alert.alert(
            '⚠️ Account Created',
            'Your account was created but we could not send OTP. Please try again later.',
            [
              {
                text: 'Go to Login',
                onPress: () => navigation.navigate('Landing'),
              },
            ]
          );
        }
      } else {
        // ❌ Registration failed
        Alert.alert('Registration Failed', response.message || 'Please try again');
      }
    } catch (error: any) {
      console.error('❌ Registration error:', error);
      
      // Get the error message from the server
      let errorMessage = 'Something went wrong. Please try again.';
      if (error.response?.data?.detail) {
        errorMessage = error.response.data.detail;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      Alert.alert('Registration Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>FS</Text>
          </View>
          <Text style={styles.headerTitle}>Create Account</Text>
          <Text style={styles.headerSubtitle}>
            Join FinSpend and start delegating spending
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <View style={styles.row}>
            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.label}>Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                value={formData.name}
                onChangeText={(text) => handleInputChange('name', text)}
              />
            </View>
            <View style={[styles.inputContainer, styles.halfWidth]}>
              <Text style={styles.label}>Surname *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your surname"
                value={formData.surname}
                onChangeText={(text) => handleInputChange('surname', text)}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>ID Number *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your South African ID number"
              value={formData.idNumber}
              onChangeText={(text) => handleInputChange('idNumber', text)}
              keyboardType="numeric"
              maxLength={13}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Phone Number *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your phone number (e.g., 0821234567)"
              value={formData.phoneNumber}
              onChangeText={(text) => handleInputChange('phoneNumber', text)}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email Address *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email address"
              value={formData.email}
              onChangeText={(text) => handleInputChange('email', text)}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password *</Text>
            <TextInput
              style={styles.input}
              placeholder="Create a password (min 6 characters)"
              value={formData.password}
              onChangeText={(text) => handleInputChange('password', text)}
              secureTextEntry
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Confirm Password *</Text>
            <TextInput
              style={styles.input}
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChangeText={(text) => handleInputChange('confirmPassword', text)}
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={[styles.registerButton, loading && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={Colors.white} />
            ) : (
              <Text style={styles.registerButtonText}>Create Account</Text>
            )}
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Landing')}>
              <Text style={styles.loginLink}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.versionText}>v1.0.0 • Hackathon Prototype</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { flexGrow: 1, paddingHorizontal: 20, paddingBottom: 30 },
  header: { alignItems: 'center', paddingTop: 40, paddingBottom: 24 },
  logoCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  logoText: { fontSize: 28, fontWeight: 'bold', color: Colors.white },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: Colors.text },
  headerSubtitle: { fontSize: 14, color: Colors.textLight, marginTop: 4, textAlign: 'center' },
  form: { backgroundColor: Colors.white, borderRadius: 16, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  halfWidth: { width: '48%' },
  inputContainer: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: Colors.text, marginBottom: 6 },
  input: { backgroundColor: Colors.background, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, borderWidth: 1, borderColor: '#e8e8e8', color: Colors.text },
  registerButton: { backgroundColor: Colors.primary, borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 8, shadowColor: Colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
  buttonDisabled: { opacity: 0.7 },
  registerButtonText: { color: Colors.white, fontSize: 16, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  footerText: { fontSize: 14, color: Colors.textLight },
  loginLink: { fontSize: 14, fontWeight: 'bold', color: Colors.primary },
  versionText: { textAlign: 'center', fontSize: 12, color: Colors.textLight, marginTop: 20 },
});

export default RegisterScreen;
