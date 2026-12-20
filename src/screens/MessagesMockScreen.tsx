import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  FlatList,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Colors } from '../constants';

type VoucherData = {
  senderName?: string;
  recipientName?: string;
  amount?: string;
  otp?: string;
  voucherNumber?: string;
};

type Chat = {
  id: string;
  name: string;
  message: string;
  time: string;
  unread: boolean;
  avatar: string;
};

type Message = {
  id: string;
  sender: string;
  text: string;
  time: string;
  isSender: boolean;
};

type MessagesMockScreenRouteProp = RouteProp<
  { MessagesMockScreen: { voucherData?: VoucherData } },
  'MessagesMockScreen'
>;

const MessagesMockScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<MessagesMockScreenRouteProp>();
  const { voucherData } = route.params || {};

  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [pin, setPin] = useState('');
  const [purchasePin, setPurchasePin] = useState('');
  const [step, setStep] = useState('chats');
  const [showQR, setShowQR] = useState(false);

  const chats: Chat[] = [
    {
      id: '1',
      name: voucherData?.senderName || 'Alilitha Manengela',
      message: `💰 A Spend with Me voucher has been sent to you!`,
      time: 'Just now',
      unread: true,
      avatar: '👩',
    },
    {
      id: '2',
      name: 'Mom',
      message: 'Dinner at 7?',
      time: '3:15 PM',
      unread: false,
      avatar: '👩',
    },
    {
      id: '3',
      name: 'Dad',
      message: 'Thanks for the update!',
      time: 'Yesterday',
      unread: false,
      avatar: '👨',
    },
  ];

  const messages = [
    {
      id: '1',
      sender: voucherData?.senderName || 'Alilitha Manengela',
      text: `Hi ${voucherData?.recipientName || 'John Smith'}, a Spend with Me voucher has been sent to you!`,
      time: 'Just now',
      isSender: false,
    },
    {
      id: '2',
      sender: voucherData?.senderName || 'Alilitha Manengela',
      text: `💰 Amount: R${voucherData?.amount || '500.00'}`,
      time: 'Just now',
      isSender: false,
    },
    {
      id: '3',
      sender: voucherData?.senderName || 'Alilitha Manengela',
      text: `🔑 To activate the voucher, enter the 4-digit code created by ${voucherData?.senderName || 'Alilitha Manengela'}:`,
      time: 'Just now',
      isSender: false,
    },
  ];

  const handleChatPress = (chat: Chat) => {
    setSelectedChat(chat);
    setStep('chat');
  };

  const handlePinSubmit = () => {
    if (pin.length !== 4) {
      Alert.alert('Error', 'Please enter a valid 4-digit PIN');
      return;
    }
    const expectedPin = voucherData?.otp || '1234';
    if (pin !== expectedPin) {
      Alert.alert('Invalid PIN', `The PIN "${pin}" is incorrect. Please try again.`);
      return;
    }
    setStep('purchase_pin');
  };

  const handlePurchasePinSubmit = () => {
    if (purchasePin.length !== 6) {
      Alert.alert('Error', 'Please enter a valid 6-digit PIN');
      return;
    }
    setStep('qr');
    setShowQR(true);
  };

  const renderChatItem = ({ item }: { item: Chat }) => (
    <TouchableOpacity style={styles.chatItem} onPress={() => handleChatPress(item)}>
      <View style={styles.chatAvatar}>
        <Text style={styles.chatAvatarText}>{item.avatar}</Text>
      </View>
      <View style={styles.chatContent}>
        <View style={styles.chatHeader}>
          <Text style={styles.chatName}>{item.name}</Text>
          <Text style={styles.chatTime}>{item.time}</Text>
        </View>
        <View style={styles.chatMessageRow}>
          <Text style={styles.chatMessage} numberOfLines={1}>
            {item.message}
          </Text>
          {item.unread && <View style={styles.unreadBadge} />}
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderChatView = () => (
    <View style={styles.chatView}>
      <View style={styles.chatHeaderBar}>
        <TouchableOpacity onPress={() => setStep('chats')}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <View style={styles.chatHeaderInfo}>
          <Text style={styles.chatHeaderName}>{selectedChat?.name}</Text>
          <Text style={styles.chatHeaderStatus}>Delivered</Text>
        </View>
        <View style={styles.chatHeaderRight}>
          <Text style={styles.headerIcon}>📞</Text>
          <Text style={styles.headerIcon}>📹</Text>
        </View>
      </View>

      <ScrollView style={styles.messagesContainer}>
        {messages.map((msg, index) => (
          <View
            key={index}
            style={[
              styles.messageBubble,
              msg.isSender ? styles.senderBubble : styles.receiverBubble,
            ]}
          >
            <Text style={styles.messageText}>{msg.text}</Text>
            <Text style={styles.messageTime}>{msg.time}</Text>
          </View>
        ))}

        {step === 'chat' && (
          <View style={styles.pinInputContainer}>
            <Text style={styles.pinLabel}>Enter 4-Digit PIN</Text>
            <Text style={styles.pinHint}>The PIN is: {voucherData?.otp || '1234'}</Text>
            <TextInput
              style={styles.pinInput}
              value={pin}
              onChangeText={setPin}
              keyboardType="numeric"
              maxLength={4}
              secureTextEntry
              placeholder="••••"
              placeholderTextColor="#999"
              autoFocus
            />
            <TouchableOpacity style={styles.pinSubmitButton} onPress={handlePinSubmit}>
              <Text style={styles.pinSubmitText}>Activate Voucher</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 'purchase_pin' && (
          <View style={styles.pinInputContainer}>
            <Text style={styles.pinLabel}>🔒 Create 6-Digit Purchase PIN</Text>
            <Text style={styles.pinSubtext}>
              This PIN will be used whenever you make a purchase
            </Text>
            <TextInput
              style={styles.pinInput}
              value={purchasePin}
              onChangeText={setPurchasePin}
              keyboardType="numeric"
              maxLength={6}
              secureTextEntry
              placeholder="••••••"
              placeholderTextColor="#999"
              autoFocus
            />
            <TouchableOpacity style={styles.pinSubmitButton} onPress={handlePurchasePinSubmit}>
              <Text style={styles.pinSubmitText}>Set PIN & Continue</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 'qr' && (
          <View style={styles.qrContainer}>
            <View style={styles.qrBox}>
              <Text style={styles.qrIcon}>📱</Text>
              <Text style={styles.qrTitle}>Your Voucher is Ready!</Text>
              <Text style={styles.qrSubtext}>
                Show this QR code at any partner merchant
              </Text>
              <View style={styles.qrCode}>
                <Text style={styles.qrCodePlaceholder}>⬛⬛⬛⬛⬛⬛⬛</Text>
                <Text style={styles.qrCodePlaceholder}>⬛⬜⬜⬜⬜⬜⬛</Text>
                <Text style={styles.qrCodePlaceholder}>⬛⬜⬛⬛⬛⬜⬛</Text>
                <Text style={styles.qrCodePlaceholder}>⬛⬜⬛⬛⬛⬜⬛</Text>
                <Text style={styles.qrCodePlaceholder}>⬛⬜⬜⬜⬜⬜⬛</Text>
                <Text style={styles.qrCodePlaceholder}>⬛⬛⬛⬛⬛⬛⬛</Text>
              </View>
              <Text style={styles.qrCodeText}>Voucher: {voucherData?.voucherNumber || 'FS-8245-8838-1880'}</Text>
              <Text style={styles.qrPurchasePin}>Purchase PIN: {purchasePin || '123456'}</Text>
              <TouchableOpacity
                style={styles.doneButton}
                onPress={() => {
                  Alert.alert(
                    '✅ Voucher Activated!',
                    'You can now use this voucher to make purchases.',
                    [{ text: 'OK' }]
                  );
                }}
              >
                <Text style={styles.doneButtonText}>✅ Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.chatInputBar}>
        <TextInput
          style={styles.chatInput}
          placeholder="iMessage"
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.sendButton}>
          <Text style={styles.sendButtonText}>📤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (step === 'chat' || step === 'purchase_pin' || step === 'qr') {
    return renderChatView();
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Messages</Text>
        <View style={styles.headerIcons}>
          <Text style={styles.headerIcon}>✏️</Text>
        </View>
      </View>

      <FlatList
        data={chats}
        renderItem={renderChatItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.chatList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    backgroundColor: '#F2F2F7',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  headerIcon: {
    fontSize: 20,
    color: Colors.primary,
    marginLeft: 16,
  },
  chatList: {
    backgroundColor: Colors.white,
  },
  chatItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  chatAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  chatAvatarText: {
    fontSize: 24,
    color: Colors.white,
  },
  chatContent: {
    flex: 1,
    justifyContent: 'center',
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chatName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  chatTime: {
    fontSize: 12,
    color: Colors.textLight,
  },
  chatMessageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  chatMessage: {
    fontSize: 14,
    color: Colors.textLight,
    flex: 1,
  },
  unreadBadge: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#007AFF',
    marginLeft: 8,
  },
  chatView: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  chatHeaderBar: {
    backgroundColor: '#F2F2F7',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    fontSize: 24,
    color: '#007AFF',
    marginRight: 12,
  },
  chatHeaderInfo: {
    flex: 1,
  },
  chatHeaderName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  chatHeaderStatus: {
    fontSize: 12,
    color: Colors.textLight,
  },
  chatHeaderRight: {
    flexDirection: 'row',
    gap: 16,
  },
  messagesContainer: {
    flex: 1,
    padding: 16,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 8,
  },
  receiverBubble: {
    backgroundColor: '#E5E5EA',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  senderBubble: {
    backgroundColor: '#007AFF',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  messageText: {
    fontSize: 15,
    color: Colors.text,
  },
  messageTime: {
    fontSize: 10,
    color: Colors.textLight,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  pinInputContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    alignItems: 'center',
  },
  pinLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  pinHint: {
    fontSize: 12,
    color: Colors.accent,
    marginBottom: 8,
  },
  pinSubtext: {
    fontSize: 12,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: 12,
  },
  pinInput: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 8,
    padding: 12,
    width: '100%',
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
    color: '#007AFF',
  },
  pinSubmitButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginTop: 16,
  },
  pinSubmitText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  qrContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    alignItems: 'center',
  },
  qrBox: {
    alignItems: 'center',
    width: '100%',
  },
  qrIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  qrTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
  },
  qrSubtext: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 4,
    textAlign: 'center',
  },
  qrCode: {
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginVertical: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  qrCodePlaceholder: {
    fontSize: 16,
    fontFamily: 'monospace',
    color: '#007AFF',
  },
  qrCodeText: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 8,
  },
  qrPurchasePin: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007AFF',
    marginTop: 4,
  },
  doneButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginTop: 16,
  },
  doneButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  chatInputBar: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: Colors.white,
    alignItems: 'center',
  },
  chatInput: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    fontSize: 16,
  },
  sendButton: {
    marginLeft: 8,
    padding: 8,
  },
  sendButtonText: {
    fontSize: 24,
  },
});

export default MessagesMockScreen;
