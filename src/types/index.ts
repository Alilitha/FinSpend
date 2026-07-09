export type RootStackParamList = {
  // Auth Screens
  Landing: undefined;
  Register: undefined;
  OTPVerification: {
    phoneNumber: string;
    email: string;
    password: string;
    name: string;
    surname: string;
    idNumber: string;
  };
  
  // Main App Screens
  Dashboard: undefined;
  ConnectBank: undefined;
  CreateVoucher: {
    bankId: string;
    bankName: string;
  };
  VoucherCreated: {
    amount: number;
    recipientName: string;
    voucherNumber: string;
    otp: string;
    bankName?: string;
  };
  VoucherDetails: undefined;
  ShareVoucher: {
    voucherNumber: string;
    otp: string;
    amount: number;
  };
  
  // Merchant Screens
  MerchantPOS: undefined;
  PaymentProcessing: {
    amount: number;
    merchantName: string;
    voucherNumber: string;
  };
  
  // Demo/Mock Screens
  WhatsAppMock: {
    voucherData: {
      amount: number;
      recipientName: string;
      voucherNumber: string;
      otp: string;
      senderName: string;
      recipientPhone?: string;
    };
  };
  MessagesMock: {
    voucherData: {
      amount: number;
      recipientName: string;
      voucherNumber: string;
      otp: string;
      senderName: string;
      recipientPhone?: string;
    };
  };
};

export interface Bank {
  id: string;
  name: string;
  logo: any;
  color: string;
  connected: boolean;
  hasFunds: boolean;
}

export interface User {
  id: string;
  name: string;
  surname: string;
  email: string;
  phoneNumber: string;
  idNumber: string;
  accountNumber?: string;
}

export interface Voucher {
  voucher_id: string;
  voucher_number: string;
  qr_code: string;
  otp: string;
  amount: number;
  remaining_balance: number;
  expiry_date: string;
  status: 'active' | 'closed' | 'expired';
  recipient_name: string;
  recipient_phone: string;
}

export interface PaymentRequest {
  voucher_number: string;
  otp: string;
  amount: number;
  merchant_id: string;
}
