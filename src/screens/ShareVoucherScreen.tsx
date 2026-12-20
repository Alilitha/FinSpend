import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Share,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors } from '../constants';

const ShareVoucherScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { voucherNumber, otp, amount } = route.params as any;

  const handleShare = async () => {
    const message = `💰 FinSpend Voucher\n\nAmount: R${amount.toFixed(2)}\nVoucher: ${voucherNumber}\nOTP: ${otp}\n\nReserve funds. Delegate spending. Stay in control.`;

    try {
      await Share.share({
        message: message,
        title: 'FinSpend Voucher',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share voucher');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.voucherInfo}>
          <Text style={styles.voucherAmount}>R{amount.toFixed(2)}</Text>
          <Text style={styles.voucherCode}>{voucherNumber}</Text>
          <Text style={styles.voucherOtp}>OTP: {otp}</Text>
        </View>

        <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
          <Text style={styles.shareButtonText}>📤 Share Voucher</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.dashboardButton}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Text style={styles.dashboardButtonText}>🏠 Back to Dashboard</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  voucherInfo: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
  },
  voucherAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  voucherCode: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 4,
  },
  voucherOtp: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.accent,
    marginTop: 4,
  },
  shareButton: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  shareButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  dashboardButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  dashboardButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ShareVoucherScreen;
