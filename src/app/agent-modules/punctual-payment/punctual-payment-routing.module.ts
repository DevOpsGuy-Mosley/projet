import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PunctualPaymentComponent } from './punctual-payment.component';
import { PunctualpaySearchComponent } from './punctualpay-search/punctualpay-search.component';
import { PunctualpayStepperComponent } from './punctualpay-stepper/punctualpay-stepper.component';


const routes: Routes = [
  {
    path: '',
    component: PunctualPaymentComponent,
    children: [
      {
        path: '', redirectTo: "/PunctualPayment/PayforThirdParty", pathMatch: "full"
      },
      {
        path: 'PayforThirdParty',
        component: PunctualpaySearchComponent,
        children:[
          {
            path: 'PayforThirdPartyStepper',
            component: PunctualpayStepperComponent,
          },
        ]
      },
      { path: '**', redirectTo: '/PunctualPayment/PayforThirdParty', pathMatch: 'full' }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PunctualPaymentRoutingModule { }
