import { NgModule } from "@angular/core";
import { CurrencyPipe, DecimalPipe } from "@angular/common";
import { ThousandsSeparatorDirective } from "./thousands-separator.directive";

@NgModule({
  declarations: [ThousandsSeparatorDirective],
  exports: [ThousandsSeparatorDirective],
  providers: [CurrencyPipe, DecimalPipe, ThousandsSeparatorDirective],
})
export class ThousandsSeparatorModule {}
