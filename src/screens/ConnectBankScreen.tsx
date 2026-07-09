import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { Colors } from '../constants';

type ConnectBankScreenNavigationProp = StackNavigationProp<RootStackParamList, 'ConnectBank'>;

const ConnectBankScreen = () => {
  const navigation = useNavigation<ConnectBankScreenNavigationProp>();
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);

  const handleConnect = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setConnected(true);
      Alert.alert(
        '✅ Bank Connected!',
        'Your Capitec account has been successfully linked.',
        [
          {
            text: 'Go to Dashboard',
            onPress: () => navigation.navigate('Dashboard'),
          },
        ]
      );
    }, 2000);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Explanation */}
        <View style={styles.explanation}>
          <Text style={styles.explanationTitle}>Link your bank account.</Text>
          <Text style={styles.explanationText}>
            Funds stay in your account. FinSpend only reserves what you delegate.
          </Text>
        </View>

        {/* Bank Card */}
        <View style={styles.bankCard}>
          <View style={styles.bankCardHeader}>
            <Text style={styles.bankName}>Capitec</Text>
            <View style={styles.bankStatus}>
              <Text style={styles.bankStatusText}>
                {connected ? '✅ Connected' : 'Awaiting verification'}
              </Text>
            </View>
          </View>
          <View style={styles.bankCardBody}>
            <Text style={styles.bankCardNumber}>•••• •••• •••• 8613</Text>
            <Text style={styles.bankCardExpiry}>Expires 12/27</Text>
          </View>
          <View style={styles.bankCardFooter}>
            <Text style={styles.bankCardChip}>💳</Text>
          </View>
        </View>

        {/* Mock API Info */}
        <View style={styles.mockInfo}>
          <Text style={styles.mockInfoTitle}>🔧 Mock API</Text>
          <Text style={styles.mockInfoText}>
            POST /api/bank/connect
          </Text>
          <Text style={styles.mockInfoText}>verifies customer</Text>
          <Text style={styles.mockInfoText}>returns account details</Text>
          <Text style={styles.mockInfoText}>access token</Text>
          <Text style={styles.mockInfoHighlight}>swap connector to go live</Text>
        </View>

        {/* Connect Button */}
        <TouchableOpacity
          style={[styles.connectButton, loading && styles.buttonDisabled]}
          onPress={handleConnect}
          disabled={loading || connected}
        >
          {loading ? (
            <ActivityIndicator color={Colors.white} />
          ) : (
            <Text style={styles.connectButtonText}>
              {connected ? '✅ Connected' : 'Connect Account'}
            </Text>
          )}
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
  explanation: {
    marginBottom: 24,
  },
  explanationTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  explanationText: {
    fontSize: 14,
    color: Colors.textLight,
    lineHeight: 20,
  },
  bankCard: {
    backgroundColor: '#00c853',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#00c853',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  bankCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  bankName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.white,
  },
  bankStatus: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  bankStatusText: {
    fontSize: 12,
    color: Colors.white,
  },
  bankCardBody: {
    marginBottom: 16,
  },
  bankCardNumber: {
    fontSize: 18,
    color: Colors.white,
    letterSpacing: 2,
  },
  bankCardExpiry: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  bankCardFooter: {
    alignItems: 'flex-end',
  },
  bankCardChip: {
    fontSize: 24,
  },
  mockInfo: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  mockInfoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  mockInfoText: {
    fontSize: 13,
    color: Colors.textLight,
    paddingVertical: 2,
  },
  mockInfoHighlight: {
    fontSize: 13,
    color: Colors.accent,
    fontWeight: 'bold',
    marginTop: 4,
  },
  connectButton: {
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
  connectButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ConnectBankScreen;
