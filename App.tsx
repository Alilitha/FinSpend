import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'react-native';
import { Colors } from './src/constants';

// Import all screens
import LandingScreen from './src/screens/LandingScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import OTPVerificationScreen from './src/screens/OTPVerificationScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import ConnectBankScreen from './src/screens/ConnectBankScreen';
import CreateVoucherScreen from './src/screens/CreateVoucherScreen';
import VoucherCreatedScreen from './src/screens/VoucherCreatedScreen';
import VoucherDetailsScreen from './src/screens/VoucherDetailsScreen';
import ShareVoucherScreen from './src/screens/ShareVoucherScreen';
import MerchantPOSScreen from './src/screens/MerchantPOSScreen';
import PaymentProcessingScreen from './src/screens/PaymentProcessingScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Landing"
          screenOptions={{
            headerStyle: {
              backgroundColor: Colors.primary,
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
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
