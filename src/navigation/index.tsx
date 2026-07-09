import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from '../types';

// Import all screens
import LandingScreen from '../screens/LandingScreen';
import RegisterScreen from '../screens/RegisterScreen';
import OTPVerificationScreen from '../screens/OTPVerificationScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ConnectBankScreen from '../screens/ConnectBankScreen';
import CreateVoucherScreen from '../screens/CreateVoucherScreen';
import VoucherCreatedScreen from '../screens/VoucherCreatedScreen';
import VoucherDetailsScreen from '../screens/VoucherDetailsScreen';
import ShareVoucherScreen from '../screens/ShareVoucherScreen';
import MerchantPOSScreen from '../screens/MerchantPOSScreen';
import PaymentProcessingScreen from '../screens/PaymentProcessingScreen';
import WhatsAppMockScreen from '../screens/WhatsAppMockScreen';
import MessagesMockScreen from '../screens/MessagesMockScreen';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Landing"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1a237e',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerBackTitle: 'Back',
      }}
    >
      <Stack.Screen 
        name="Landing" 
        component={LandingScreen} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Register" 
        component={RegisterScreen} 
        options={{ 
          title: 'Create Account',
          headerShown: true,
        }}
      />
      <Stack.Screen 
        name="OTPVerification" 
        component={OTPVerificationScreen} 
        options={{ 
          title: 'Verify Phone',
          headerShown: true,
        }}
      />
      <Stack.Screen 
        name="Dashboard" 
        component={DashboardScreen} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="ConnectBank" 
        component={ConnectBankScreen} 
        options={{ 
          title: 'Connect Bank',
          headerShown: true,
        }}
      />
      <Stack.Screen 
        name="CreateVoucher" 
        component={CreateVoucherScreen} 
        options={{ 
          title: 'Create Voucher',
          headerShown: true,
        }}
      />
      <Stack.Screen 
        name="VoucherCreated" 
        component={VoucherCreatedScreen} 
        options={{ 
          title: 'Voucher Created',
          headerShown: true,
        }}
      />
      <Stack.Screen 
        name="VoucherDetails" 
        component={VoucherDetailsScreen} 
        options={{ 
          title: 'Voucher Details',
          headerShown: true,
        }}
      />
      <Stack.Screen 
        name="ShareVoucher" 
        component={ShareVoucherScreen} 
        options={{ 
          title: 'Share Voucher',
          headerShown: true,
        }}
      />
      <Stack.Screen 
        name="MerchantPOS" 
        component={MerchantPOSScreen} 
        options={{ 
          title: 'Merchant POS',
          headerShown: true,
        }}
      />
      <Stack.Screen 
        name="PaymentProcessing" 
        component={PaymentProcessingScreen} 
        options={{ 
          title: 'Processing Payment',
          headerShown: false,
        }}
      />
      <Stack.Screen 
        name="WhatsAppMock" 
        component={WhatsAppMockScreen} 
        options={{ 
          title: 'WhatsApp',
          headerShown: false,
        }}
      />
      <Stack.Screen 
        name="MessagesMock" 
        component={MessagesMockScreen} 
        options={{ 
          title: 'Messages',
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
