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
import QRCode from 'react-native-qrcode-svg';

const ShareVoucherScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { voucherNumber, otp, amount } = route.params as any;

  const shareOptions = [
    { icon: '💬', name: 'WhatsApp', color: '#25D366' },
    { icon: '📧', name: 'Gmail', color: '#EA4335' },
    { icon: '💬', name: 'Messages', color: '#34A853' },
    { icon: '🔍', name: 'Google', color: '#4285F4' },
    { icon: '📤', name: 'Quick Share', color: '#1a237e' },
    { icon: '📱', name: 'QR Code', color: '#000000' },
  ];

  const handleShare = async (method: string) => {
    try {
      const message = `💰 FinSpend Voucher\n\nAmount: R${amount.toFixed(2)}\nVoucher: ${voucherNumber}\nOTP: ${otp}\n\nReserve funds. Delegate spending. Stay in control.`;

      if (method === 'QR Code') {
        // Show QR code
        Alert.alert('📱 QR Code', 'Show this QR code to the merchant', [
          { text: 'OK' },
        ]);
      } else {
        await Share.share({
          message: message,
          title: 'FinSpend Voucher',
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to share voucher');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* QR Code Preview */}
        <View style={styles.qrContainer}>
          <QRCode
            value={`${voucherNumber}|${otp}`}
            size={120}
            color={Colors.primary}
            backgroundColor={Colors.white}
          />
          <Text style={styles.qrLabel}>Scan to redeem</Text>
        </View>

        {/* Voucher Info */}
        <View style={styles.voucherInfo}>
          <Text style={styles.voucherAmount}>R{amount.toFixed(2)}</Text>
          <Text style={styles.voucherCode}>{voucherNumber}</Text>
          <Text style={styles.voucherOtp}>OTP: {otp}</Text>
        </View>

        {/* Share Options */}
        <Text style={styles.shareTitle}>Share via</Text>
        <View style={styles.shareGrid}>
          {shareOptions.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.shareOption}
              onPress={() => handleShare(option.name)}
            >
              <View style={[styles.shareIconContainer, { backgroundColor: option.color + '20' }]}>
                <Text style={styles.shareIcon}>{option.icon}</Text>
              </View>
              <Text style={styles.shareOptionName}>{option.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Message Preview */}
        <View style={styles.messagePreview}>
          <Text style={styles.messagePreviewTitle}>📝 Message Preview</Text>
          <Text style={styles.messagePreviewText}>
            💰 FinSpend Voucher{'\n\n'}
            Amount: R{amount.toFixed(2)}{'\n'}
            Voucher: {voucherNumber}{'\n'}
            OTP: {otp}{'\n\n'}
            Reserve funds. Delegate spending. Stay in control.
          </Text>
        </View>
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
  qrContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  qrLabel: {
    fontSize: 12,
    color: Colors.textLight,
    marginTop: 8,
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
  shareTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  shareGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  shareOption: {
    alignItems: 'center',
    width: '30%',
    marginBottom: 16,
  },
  shareIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  shareIcon: {
    fontSize: 24,
  },
  shareOptionName: {
    fontSize: 12,
    color: Colors.textLight,
  },
  messagePreview: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
  },
  messagePreviewTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  messagePreviewText: {
    fontSize: 13,
    color: Colors.textLight,
    lineHeight: 20,
  },
});

export default ShareVoucherScreen;
