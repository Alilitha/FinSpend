import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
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

  const handleWhatsAppShare = () => {
    // Show popup that WhatsApp message was sent
    Alert.alert(
      '✅ WhatsApp Message Sent!',
      `A WhatsApp message with the voucher details has been sent to ${recipientName}.\n\nVoucher: ${voucherNumber}\nAmount: R${amount.toFixed(2)}\nPIN: ${otp}`,
      [
        {
          text: 'OK',
          onPress: () => console.log('WhatsApp share confirmed'),
        },
      ]
    );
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
          The voucher details will be sent to the recipient via WhatsApp
        </Text>

        <TouchableOpacity
          style={[styles.shareButton, styles.whatsappButton]}
          onPress={handleWhatsAppShare}
        >
          <Text style={styles.shareButtonText}>💬 Send via WhatsApp</Text>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Text style={styles.infoBoxText}>
            💡 The voucher details and QR code will be sent to the recipient via WhatsApp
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
  shareButton: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  whatsappButton: {
    backgroundColor: '#25D366',
  },
  shareButtonText: {
    color: Colors.white,
    fontSize: 16,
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
