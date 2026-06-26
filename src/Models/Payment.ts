export interface PaymentResult {
  success: boolean;
  transactionId: string;
  amount: number;
  userId: string;
  subscriptionId: string;
  planType: string;
  message: string;
}

export interface ProcessPaymentDto {
  userId: string;
  subscriptionId: string;
  amount: number;
  planType: string;
}
