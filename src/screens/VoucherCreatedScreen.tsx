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
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { Colors } from '../constants';

type VoucherCreatedScreenNavigationProp = StackNavigationProp<RootStackParamList, 'VoucherCreated'>;

const VoucherCreatedScreen = () => {
  const navigation = useNavigation<VoucherCreatedScreenNavigationProp>();
  const route = useRoute();
  const { amount, recipientName, voucherNumber, otp, bankName } = route.params as any;

  const handleShare = async (method: string) => {
    const message = `💰 FinSpend Digital Voucher\n\nYou've received a spending voucher!\n\nSender: ${recipientName}\nAmount: R${amount.toFixed(2)}\nVoucher Code: ${voucherNumber}\nPIN: ${otp}\n\n📱 Scan QR code or enter code at any partner merchant.\n\nReserve funds. Delegate spending. Stay in control.\n\n🔗 Open Voucher: [Link]`;

    try {
      await Share.share({
        message: message,
        title: 'FinSpend Voucher',
      });
    } catch (error) {
      Alert.alert('Error', 'Could not share voucher. Please try again.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.successCard}>
          <Text style={styles.successIcon}>✅</Text>
          <Text style={styles.successTitle}>Voucher Created Successfully!</Text>
          <Text style={styles.successSubtitle}>
            R{amount.toFixed(2)} has been reserved from {bankName || 'your account'}
          </Text>
        </View>

        <View style={styles.voucherInfo}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Recipient</Text>
            <Text style={styles.infoValue}>{recipientName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Amount</Text>
            <Text style={styles.infoValue}>R{amount.toFixed(2)}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Voucher Code</Text>
            <Text style={styles.infoValue}>{voucherNumber}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>4-Digit PIN</Text>
            <Text style={[styles.infoValue, styles.pinValue]}>{otp}</Text>
          </View>
        </View>

        <Text style={styles.shareTitle}>📤 Share Voucher</Text>
        <Text style={styles.shareSubtitle}>
          The QR code and voucher details will be sent to the recipient
        </Text>

        <View style={styles.shareButtons}>
          <TouchableOpacity
            style={[styles.shareButton, styles.whatsappButton]}
            onPress={() => handleShare('whatsapp')}
          >
            <Text style={styles.shareButtonText}>💬 WhatsApp</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.shareButton, styles.emailButton]}
            onPress={() => handleShare('email')}
          >
            <Text style={styles.shareButtonText}>📧 Email</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.shareButton, styles.smsButton]}
            onPress={() => handleShare('sms')}
          >
            <Text style={styles.shareButtonText}>📱 SMS</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoBoxText}>
            💡 The voucher details and QR code have been sent to the recipient
            {'\n\n'}
            📌 The recipient must enter the 4-digit PIN to activate the voucher
            {'\n\n'}
            ℹ️ Messages are sent by FinSpend on your behalf
          </Text>
        </View>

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
  successCard: {
    backgroundColor: Colors.accent,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  successIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.white,
  },
  successSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
    textAlign: 'center',
  },
  voucherInfo: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 14,
    color: Colors.textLight,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  pinValue: {
    color: Colors.accent,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
  shareTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  shareSubtitle: {
    fontSize: 13,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: 16,
  },
  shareButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 16,
  },
  shareButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  whatsappButton: {
    backgroundColor: '#25D366',
  },
  emailButton: {
    backgroundColor: '#EA4335',
  },
  smsButton: {
    backgroundColor: '#34A853',
  },
  shareButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: '#f0f4ff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  infoBoxText: {
    fontSize: 13,
    color: Colors.textLight,
    textAlign: 'center',
    lineHeight: 20,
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

export default VoucherCreatedScreen;
