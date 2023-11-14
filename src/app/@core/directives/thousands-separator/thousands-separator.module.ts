import { NgModule } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { ThousandsSeparatorDirective } from './thousands-separator.directive';

@NgModule({
  exports: [ThousandsSeparatorDirective],
  declarations: [ThousandsSeparatorDirective],
  providers: [CurrencyPipe, DecimalPipe]
})
export class ThousandsSeparatorModule {}