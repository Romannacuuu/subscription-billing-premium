import { PaymentResult } from '../Models/Payment';

export interface IPaymentObserver {
  onPaymentSuccess(result: PaymentResult): void;
}

export interface IPaymentSubject {
  attach(observer: IPaymentObserver): void;
  detach(observer: IPaymentObserver): void;
  notify(result: PaymentResult): void;
}
