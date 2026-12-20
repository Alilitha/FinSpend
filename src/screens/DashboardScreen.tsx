import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  Alert,
  Modal,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { Colors } from '../constants';
import { bankService } from '../services/api';

type DashboardScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Dashboard'>;

type BankId = keyof typeof BANK_LOGOS;

type Bank = {
  id: BankId;
  name: string;
  connected: boolean;
  hasFunds: boolean;
};

type BankOption = {
  id: BankId;
  name: string;
};

// Bank logos mapping
const BANK_LOGOS = {
  capitec: require('../../assets/capitec.png'),
  fnb: require('../../assets/fnb.png'),
  absa: require('../../assets/absa.png'),
  standard: require('../../assets/standard.png'),
  nedbank: require('../../assets/nedbank.png'),
};

// Mock initial data - In production, this comes from API
const INITIAL_BANKS: Bank[] = [
  { id: 'capitec', name: 'Capitec Bank', connected: true, hasFunds: true },
  { id: 'fnb', name: 'FNB', connected: true, hasFunds: false },
];

const ALL_BANKS: BankOption[] = [
  { id: 'capitec', name: 'Capitec Bank' },
  { id: 'fnb', name: 'FNB' },
  { id: 'absa', name: 'ABSA' },
  { id: 'standard', name: 'Standard Bank' },
  { id: 'nedbank', name: 'Nedbank' },
];

const DashboardScreen = () => {
  const navigation = useNavigation<DashboardScreenNavigationProp>();
  const [userBanks, setUserBanks] = useState<Bank[]>(INITIAL_BANKS);
  const [showAddBankModal, setShowAddBankModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [loadingStep, setLoadingStep] = useState(0);

  const addBankSteps = [
    'Verifying account...',
    'Account found',
    'Connecting to bank...',
    'Connection successful',
    'Adding to your banks...',
    'Ready to use',
  ];

  const handleAddBank = (bank: BankOption) => {
    setLoading(true);
    setLoadingStep(0);
    setLoadingMessage(addBankSteps[0]);

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      if (currentStep < addBankSteps.length) {
        setLoadingStep(currentStep);
        setLoadingMessage(addBankSteps[currentStep]);
      } else {
        clearInterval(interval);
        const newBank = { ...bank, connected: true, hasFunds: true };
        setUserBanks([...userBanks, newBank]);
        setLoading(false);
        setShowAddBankModal(false);
        Alert.alert('Success', `${bank.name} has been connected successfully!`);
      }
    }, 1200);
  };

  const handleCreateVoucher = (bank: Bank) => {
    if (!bank.hasFunds) {
      Alert.alert('Insufficient Funds', 'This account does not have available funds.');
      return;
    }
    navigation.navigate('CreateVoucher', { bankId: bank.id, bankName: bank.name });
  };

  const renderBankItem = ({ item }: { item: Bank }) => (
    <View style={styles.bankCard}>
      <View style={styles.bankCardLeft}>
        <Image source={BANK_LOGOS[item.id as keyof typeof BANK_LOGOS] || BANK_LOGOS.capitec} style={styles.bankLogo} />
        <View style={styles.bankInfo}>
          <Text style={styles.bankName}>{item.name}</Text>
          <View style={styles.statusBadge}>
            <View style={[styles.statusDot, { backgroundColor: item.connected ? Colors.success : Colors.error }]} />
            <Text style={styles.statusText}>{item.connected ? 'Connected' : 'Disconnected'}</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity
        style={[styles.voucherButton, !item.hasFunds && styles.voucherButtonDisabled]}
        onPress={() => handleCreateVoucher(item)}
        disabled={!item.hasFunds}
      >
        <Text style={styles.voucherButtonText}>Create Voucher</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>F</Text>
          </View>
          <Text style={styles.appName}>FinSpend</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userGreeting}>Hello, John</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Your Banks */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Banks</Text>
        </View>

        <FlatList
          data={userBanks}
          renderItem={renderBankItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.bankList}
          scrollEnabled={false}
        />

        {/* Add Bank */}
        <TouchableOpacity style={styles.addBankButton} onPress={() => setShowAddBankModal(true)}>
          <Text style={styles.addBankButtonText}>+ Add Bank</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Add Bank Modal */}
      <Modal visible={showAddBankModal} transparent={true} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add a Bank</Text>
              <TouchableOpacity onPress={() => setShowAddBankModal(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={Colors.accent} />
                <Text style={styles.loadingText}>{loadingMessage}</Text>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${(loadingStep / (addBankSteps.length - 1)) * 100}%` }]} />
                </View>
              </View>
            ) : (
              <FlatList
                data={ALL_BANKS.filter(b => !userBanks.some(ub => ub.id === b.id))}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.bankOption} onPress={() => handleAddBank(item)}>
                    <Image source={BANK_LOGOS[item.id] || BANK_LOGOS.capitec} style={styles.bankOptionLogo} />
                    <Text style={styles.bankOptionName}>{item.name}</Text>
                    <View style={styles.connectBadge}>
                      <Text style={styles.connectBadgeText}>Connect</Text>
                    </View>
                  </TouchableOpacity>
                )}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.bankOptionsList}
              />
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  logoText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
  },
  appName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    letterSpacing: 0.3,
  },
  userInfo: {
    alignItems: 'flex-end',
  },
  userGreeting: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  sectionHeader: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    letterSpacing: 0.3,
  },
  bankList: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  bankCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bankCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  bankLogo: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  bankInfo: {
    flex: 1,
  },
  bankName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  voucherButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  voucherButtonDisabled: {
    backgroundColor: Colors.border,
  },
  voucherButtonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  addBankButton: {
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 12,
    alignItems: 'center',
  },
  addBankButtonText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  modalClose: {
    fontSize: 20,
    color: Colors.textLight,
  },
  bankOptionsList: {
    paddingBottom: 20,
  },
  bankOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  bankOptionLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 14,
  },
  bankOptionName: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
    fontWeight: '500',
  },
  connectBadge: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 10,
  },
  connectBadgeText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 15,
    color: Colors.text,
    textAlign: 'center',
  },
  progressBar: {
    width: '100%',
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 20,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 2,
  },
});

export default DashboardScreen;
