import { ThousandsSeparatorModule } from "&app/@core/directives";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { HttpClientModule } from "@angular/common/http";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { TRANSLATE_MODULES } from "../share.module";
import { RouterTestingModule } from "@angular/router/testing";

@NgModule({
  declarations: [],
  providers: [],
  imports: [
    ThousandsSeparatorModule,
    RouterTestingModule,
    FormsModule,
    NoopAnimationsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CustomMaterialModule,
    ...TRANSLATE_MODULES,
  ],
  exports: [
    ThousandsSeparatorModule,
    RouterTestingModule,
    FormsModule,
    NoopAnimationsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CustomMaterialModule,
  ],
})
export class SharedTestingModules {}
