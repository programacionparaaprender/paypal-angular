import { Routes } from '@angular/router';
import { CreatePaymentComponent } from './create-payment/create-payment.component';
import { SuccessPaymentComponent } from './success-payment/success-payment.component';

export const routes: Routes = [
  { path: '', component: CreatePaymentComponent }, // raíz
  { path: 'create-payment', component: CreatePaymentComponent }, // crear pago
  { path: 'paypal/success', component: SuccessPaymentComponent }, // éxito
  { path: '**', redirectTo: '/create-payment' }, // 🔚 siempre al final
];

