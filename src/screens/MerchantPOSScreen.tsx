import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { Colors } from '../constants';

type RootStackParamList = {
  PaymentProcessing: { amount: number; merchantName: string; voucherNumber: string };
};

const MerchantPOSScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [voucherNumber, setVoucherNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [merchantName, setMerchantName] = useState('Woolworths Sandton');
  const [purchaseAmount, setPurchaseAmount] = useState('');
  const [scanMode, setScanMode] = useState(false);

  const handleProcessPayment = () => {
    if (!voucherNumber || !otp || !purchaseAmount) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    navigation.navigate('PaymentProcessing', {
      amount: parseFloat(purchaseAmount),
      merchantName,
      voucherNumber,
    });
  };

  const handleScan = () => {
    setScanMode(!scanMode);
    if (!scanMode) {
      Alert.alert(
        'Scan QR Code',
        'Point camera at QR code',
        [{ text: 'Simulate Scan', onPress: () => {
          setVoucherNumber('FS-8245-8838-1880');
          setOtp('512975');
        }}]
      );
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <View style={styles.merchantCard}>
          <Text style={styles.merchantLabel}>Merchant</Text>
          <Text style={styles.merchantName}>{merchantName}</Text>
        </View>

        <View style={styles.modeSelector}>
          <TouchableOpacity
            style={[styles.modeButton, !scanMode && styles.modeActive]}
            onPress={() => setScanMode(false)}
          >
            <Text style={[styles.modeButtonText, !scanMode && styles.modeActiveText]}>
              Enter Code
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeButton, scanMode && styles.modeActive]}
            onPress={handleScan}
          >
            <Text style={[styles.modeButtonText, scanMode && styles.modeActiveText]}>
              Scan QR
            </Text>
          </TouchableOpacity>
        </View>

        {scanMode && (
          <View style={styles.scanArea}>
            <View style={styles.scanBox}>
              <Text style={styles.scanBoxIcon}>QR</Text>
              <Text style={styles.scanBoxLabel}>Scan QR code</Text>
            </View>
            <TouchableOpacity style={styles.simulateButton} onPress={handleScan}>
              <Text style={styles.simulateButtonText}>Simulate Scan</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Voucher Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter voucher number"
              value={voucherNumber}
              onChangeText={setVoucherNumber}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>OTP</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter OTP"
              value={otp}
              onChangeText={setOtp}
              secureTextEntry
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Merchant Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter merchant name"
              value={merchantName}
              onChangeText={setMerchantName}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Amount (R)</Text>
            <TextInput
              style={styles.input}
              placeholder="0.00"
              value={purchaseAmount}
              onChangeText={setPurchaseAmount}
              keyboardType="numeric"
            />
          </View>

          <TouchableOpacity style={styles.processButton} onPress={handleProcessPayment}>
            <Text style={styles.processButtonText}>Process Payment</Text>
          </TouchableOpacity>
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
  merchantCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  merchantLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  merchantName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 4,
  },
  modeSelector: {
    flexDirection: 'row',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  modeActive: {
    backgroundColor: Colors.accent,
  },
  modeButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  modeActiveText: {
    color: Colors.white,
  },
  scanArea: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  scanBox: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: Colors.background,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  scanBoxIcon: {
    fontSize: 32,
    fontWeight: '300',
    color: Colors.textLight,
  },
  scanBoxLabel: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 8,
  },
  simulateButton: {
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: Colors.accent,
    borderRadius: 8,
  },
  simulateButtonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  form: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  inputContainer: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 5,
    letterSpacing: 0.3,
  },
  input: {
    backgroundColor: Colors.background,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: Colors.border,
    color: Colors.text,
  },
  processButton: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 4,
  },
  processButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});

export default MerchantPOSScreen;
