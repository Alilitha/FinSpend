import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { Colors } from '../constants';
import { authService } from '../services/api';

type OTPVerificationScreenNavigationProp = StackNavigationProp<RootStackParamList, 'OTPVerification'>;

const OTPVerificationScreen = () => {
  const navigation = useNavigation<OTPVerificationScreenNavigationProp>();
  const route = useRoute();
  const { phoneNumber, email, password, name, surname, idNumber } = route.params as any;
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleOtpChange = (text: string, index: number) => {
    if (text && !/^\d+$/.test(text)) return;
    
    const newOtp = [...otp];
    newOtp[index] = text.slice(0, 1);
    setOtp(newOtp);

    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOTP = async () => {
    const otpCode = otp.join('');
    
    if (otpCode.length !== 6) {
      Alert.alert('Error', 'Please enter all 6 digits');
      return;
    }

    setLoading(true);
    console.log('🔐 Verifying OTP:', otpCode);

    try {
      const verifyResponse = await authService.verifyOTP(phoneNumber, otpCode);
      console.log('📥 Verify OTP response:', verifyResponse);
      
      if (verifyResponse.success) {
        console.log('✅ OTP Verified Successfully!');
        
        // Store user session
        const userData = {
          name,
          surname,
          email,
          phoneNumber,
          idNumber,
          isVerified: true,
          createdAt: new Date().toISOString()
        };
        
        if (typeof window !== 'undefined') {
          localStorage.setItem('finspend_user', JSON.stringify(userData));
          localStorage.setItem('finspend_isLoggedIn', 'true');
        }
        
        console.log('📦 User session stored');
        
        // ✅ FIX: Navigate IMMEDIATELY before showing Alert
        console.log('🚀 Navigating to Dashboard...');
        
        try {
          navigation.replace('Dashboard');
          console.log('✅ Navigation to Dashboard executed!');
        } catch (navError) {
          console.error('❌ Navigation error:', navError);
        }
        
        // Show Alert after navigation (so it doesn't block)
        Alert.alert(
          '🎉 Welcome!',
          'Your account has been verified and you are now logged in.',
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert('Verification Failed', verifyResponse.message || 'Invalid OTP. Please try again.');
      }
    } catch (error: any) {
      console.error('❌ Verification error:', error);
      Alert.alert('Error', error.response?.data?.detail || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;
    
    setResending(true);
    console.log('📱 Resending OTP to:', phoneNumber);
    
    try {
      const response = await authService.sendOTP(phoneNumber);
      console.log('📥 Resend OTP response:', response);
      
      if (response.success) {
        Alert.alert('✅ OTP Sent', 'New OTP sent to your phone');
        setTimer(60);
        setCanResend(false);
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      } else {
        Alert.alert('Error', response.message || 'Failed to resend OTP');
      }
    } catch (error: any) {
      console.error('❌ Resend error:', error);
      Alert.alert('Error', 'Failed to resend OTP. Please try again.');
    } finally {
      setResending(false);
    }
  };

  // Auto-fill with 123456 for testing
  const autoFillOTP = () => {
    setOtp(['1', '2', '3', '4', '5', '6']);
    setTimeout(() => handleVerifyOTP(), 300);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>📱</Text>
          </View>
          <Text style={styles.title}>Verify Your Phone</Text>
          <Text style={styles.subtitle}>
            Enter the 6-digit code sent to{' '}
            <Text style={styles.phoneHighlight}>{phoneNumber}</Text>
          </Text>
          <View style={styles.mockBadge}>
            <Text style={styles.mockBadgeText}>MOCK MODE - Use: 123456</Text>
          </View>
        </View>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => { inputRefs.current[index] = ref; }}
              style={digit ? [styles.otpInput, styles.otpInputFilled] : styles.otpInput}
              value={digit}
              onChangeText={(text) => handleOtpChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="numeric"
              maxLength={1}
              autoFocus={index === 0}
              editable={!loading}
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.autoFillButton}
          onPress={autoFillOTP}
          disabled={loading}
        >
          <Text style={styles.autoFillButtonText}>⚡ Auto-fill with 123456</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.verifyButton, loading && styles.buttonDisabled]}
          onPress={handleVerifyOTP}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={Colors.white} />
          ) : (
            <Text style={styles.verifyButtonText}>Verify & Continue</Text>
          )}
        </TouchableOpacity>

        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Didn't receive the code?</Text>
          <TouchableOpacity
            onPress={handleResendOTP}
            disabled={!canResend || resending}
          >
            <Text
              style={[
                styles.resendButton,
                !canResend && styles.resendButtonDisabled,
              ]}
            >
              {resending ? 'Sending...' : canResend ? 'Resend Code' : `Resend in ${timer}s`}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 60,
    paddingBottom: 30,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textLight,
    textAlign: 'center',
    lineHeight: 20,
  },
  phoneHighlight: {
    fontWeight: 'bold',
    color: Colors.primary,
  },
  mockBadge: {
    marginTop: 12,
    backgroundColor: '#f0f4ff',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  mockBadgeText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginBottom: 16,
  },
  otpInput: {
    width: 45,
    height: 55,
    backgroundColor: Colors.white,
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  otpInputFilled: {
    borderColor: Colors.primary,
    backgroundColor: '#f0f4ff',
  },
  autoFillButton: {
    marginBottom: 16,
    paddingVertical: 8,
    alignItems: 'center',
  },
  autoFillButtonText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  verifyButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  verifyButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  resendText: {
    fontSize: 14,
    color: Colors.textLight,
    marginRight: 8,
  },
  resendButton: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  resendButtonDisabled: {
    color: Colors.textLight,
  },
});

export default OTPVerificationScreen;
