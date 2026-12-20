import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { Colors } from '../constants';

type CreateVoucherScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CreateVoucher'>;

const CreateVoucherScreen = () => {
  const navigation = useNavigation<CreateVoucherScreenNavigationProp>();
  const route = useRoute();
  const { bankId, bankName } = route.params as any;

  const [recipientName, setRecipientName] = useState('John');
  const [recipientSurname, setRecipientSurname] = useState('Smith');
  const [recipientPhone, setRecipientPhone] = useState('0821234567');
  const [amount, setAmount] = useState('500');
  const [pin, setPin] = useState('1234');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [loadingIndex, setLoadingIndex] = useState(0);
  const [voucherData, setVoucherData] = useState<{
    amount: number;
    recipientName: string;
    voucherNumber: string;
    otp: string;
    bankName: string;
    recipientPhone: string;
  } | null>(null);
  const [showShareOptions, setShowShareOptions] = useState(false);

  const loadingSteps = [
    'Verifying account...',
    'Account found',
    'Checking available balance...',
    'Balance verified',
    'Requesting fund reservation...',
    'Funds reserved successfully',
    'Creating secure token...',
    'Token created',
    'Generating voucher...',
    'Voucher generated',
    'Sending to recipient...',
    'Voucher sent successfully!',
  ];

  const handleCreateVoucher = () => {
    if (!recipientName || !recipientSurname || !recipientPhone || !amount || !pin) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (pin.length !== 4) {
      Alert.alert('Error', 'PIN must be exactly 4 digits');
      return;
    }

    if (parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Amount must be greater than 0');
      return;
    }

    if (bankId === 'fnb') {
      Alert.alert('Insufficient Funds', 'This account does not have sufficient funds.');
      return;
    }

    setLoading(true);
    setLoadingIndex(0);
    setLoadingStep(loadingSteps[0]);

    const voucherCode = `FS-${Date.now().toString().slice(-8)}`;
    const generatedPin = pin;

    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex++;
      if (currentIndex < loadingSteps.length) {
        setLoadingIndex(currentIndex);
        setLoadingStep(loadingSteps[currentIndex]);
      } else {
        clearInterval(interval);
        setLoading(false);
        setShowShareOptions(true);
        setVoucherData({
          amount: parseFloat(amount),
          recipientName: `${recipientName} ${recipientSurname}`,
          voucherNumber: voucherCode,
          otp: generatedPin,
          bankName: bankName,
          recipientPhone: recipientPhone,
        });
      }
    }, 800);
  };

  const handleShareWhatsApp = () => {
    navigation.navigate('WhatsAppMock', {
      voucherData: {
        amount: voucherData?.amount || parseFloat(amount),
        recipientName: voucherData?.recipientName || `${recipientName} ${recipientSurname}`,
        voucherNumber: voucherData?.voucherNumber || `FS-${Date.now().toString().slice(-8)}`,
        otp: voucherData?.otp || pin,
        senderName: 'Alilitha Manengela',
      }
    });
  };

  const handleShareMessages = () => {
    navigation.navigate('MessagesMock', {
      voucherData: {
        amount: voucherData?.amount || parseFloat(amount),
        recipientName: voucherData?.recipientName || `${recipientName} ${recipientSurname}`,
        voucherNumber: voucherData?.voucherNumber || `FS-${Date.now().toString().slice(-8)}`,
        otp: voucherData?.otp || pin,
        senderName: 'Alilitha Manengela',
      }
    });
  };

  const handleDone = () => {
    navigation.navigate('Dashboard');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Create Voucher</Text>
          <Text style={styles.subtitle}>Reserve funds from {bankName}</Text>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.accent} />
            <Text style={styles.loadingStep}>{loadingStep}</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${(loadingIndex / (loadingSteps.length - 1)) * 100}%` }]} />
            </View>
            <Text style={styles.loadingProgress}>
              {Math.round((loadingIndex / (loadingSteps.length - 1)) * 100)}%
            </Text>
          </View>
        ) : showShareOptions ? (
          <View style={styles.shareContainer}>
            <View style={styles.successCard}>
              <Text style={styles.successIcon}>✓</Text>
              <Text style={styles.successTitle}>Voucher Created</Text>
              <Text style={styles.successSubtitle}>
                R{amount} reserved from {bankName}
              </Text>
            </View>

            <View style={styles.voucherInfo}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Recipient</Text>
                <Text style={styles.infoValue}>{recipientName} {recipientSurname}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Amount</Text>
                <Text style={styles.infoValue}>R{amount}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Voucher</Text>
                <Text style={styles.infoValue}>{voucherData?.voucherNumber}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>PIN</Text>
                <Text style={[styles.infoValue, styles.pinValue]}>{voucherData?.otp}</Text>
              </View>
            </View>

            <Text style={styles.shareTitle}>Share Voucher</Text>
            <Text style={styles.shareSubtitle}>Send voucher details to the recipient</Text>

            <View style={styles.shareButtons}>
              <TouchableOpacity style={[styles.shareButton, styles.whatsappButton]} onPress={handleShareWhatsApp}>
                <Text style={styles.shareButtonText}>WhatsApp</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.shareButton, styles.messagesButton]} onPress={handleShareMessages}>
                <Text style={styles.shareButtonText}>Messages</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
              <Text style={styles.doneButtonText}>Done</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Recipient Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter recipient's name"
                value={recipientName}
                onChangeText={setRecipientName}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Recipient Surname</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter recipient's surname"
                value={recipientSurname}
                onChangeText={setRecipientSurname}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                style={styles.input}
                placeholder="0821234567"
                value={recipientPhone}
                onChangeText={setRecipientPhone}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Amount (R)</Text>
              <TextInput
                style={styles.input}
                placeholder="0.00"
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>4-Digit PIN</Text>
              <TextInput
                style={styles.input}
                placeholder="Create a 4-digit PIN"
                value={pin}
                onChangeText={setPin}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
              />
            </View>

            <TouchableOpacity style={styles.createButton} onPress={handleCreateVoucher}>
              <Text style={styles.createButtonText}>Create Voucher</Text>
            </TouchableOpacity>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                R{amount || '0'} will be reserved from your {bankName} account.
                You remain the owner until the voucher is spent.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  form: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 6,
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
  createButton: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 8,
  },
  createButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  infoBox: {
    marginTop: 16,
    padding: 14,
    backgroundColor: Colors.accentLight,
    borderRadius: 10,
  },
  infoText: {
    fontSize: 13,
    color: Colors.accent,
    textAlign: 'center',
    lineHeight: 20,
  },
  loadingContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    minHeight: 280,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  loadingStep: {
    fontSize: 15,
    color: Colors.text,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 16,
    minHeight: 40,
  },
  progressBar: {
    width: '100%',
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 2,
  },
  loadingProgress: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 8,
  },
  shareContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  successCard: {
    alignItems: 'center',
    paddingVertical: 16,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  successIcon: {
    fontSize: 40,
    fontWeight: '300',
    color: Colors.success,
    marginBottom: 8,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.success,
  },
  successSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  voucherInfo: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  infoLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
  },
  pinValue: {
    color: Colors.accent,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 4,
  },
  shareTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 2,
  },
  shareSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 14,
  },
  shareButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 12,
  },
  shareButton: {
    paddingVertical: 11,
    paddingHorizontal: 28,
    borderRadius: 10,
    alignItems: 'center',
    flex: 0.45,
  },
  whatsappButton: {
    backgroundColor: '#25D366',
  },
  messagesButton: {
    backgroundColor: '#007AFF',
  },
  shareButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  doneButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  doneButtonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
});

export default CreateVoucherScreen;
