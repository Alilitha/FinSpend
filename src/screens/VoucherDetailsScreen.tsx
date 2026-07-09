import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '../constants';

const VoucherDetailsScreen = () => {
  const voucherData = {
    status: 'ACTIVE',
    voucherNumber: 'FS-8245-8838-1880',
    otp: '512975',
    recipient: 'John Smith',
    originalAmount: 500.00,
    remainingBalance: 350.00,
    expiryDate: '2026-12-31',
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{voucherData.status}</Text>
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Voucher Number</Text>
            <Text style={styles.detailValue}>{voucherData.voucherNumber}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>OTP</Text>
            <Text style={styles.detailValue}>{voucherData.otp}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Recipient</Text>
            <Text style={styles.detailValue}>{voucherData.recipient}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Original Amount</Text>
            <Text style={styles.detailValue}>R{voucherData.originalAmount.toFixed(2)}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Remaining Balance</Text>
            <Text style={[styles.detailValue, styles.remainingBalance]}>
              R{voucherData.remainingBalance.toFixed(2)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Expiry Date</Text>
            <Text style={styles.detailValue}>{voucherData.expiryDate}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.shareButton} onPress={() => {}}>
          <Text style={styles.shareButtonText}>📤 Share Voucher</Text>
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
  statusBadge: {
    alignSelf: 'center',
    backgroundColor: Colors.accent,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 20,
  },
  statusText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  detailsContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  detailLabel: {
    fontSize: 14,
    color: Colors.textLight,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  remainingBalance: {
    color: Colors.accent,
  },
  shareButton: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  shareButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default VoucherDetailsScreen;
