import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BridgePaymentRoutingModule } from './bridge-payment-routing.module';
import { BridgePaymentComponent } from './bridge-payment.component';


@NgModule({
  declarations: [
    BridgePaymentComponent
  ],
  imports: [
    CommonModule,
    BridgePaymentRoutingModule
  ]
})
export class BridgePaymentModule { }
