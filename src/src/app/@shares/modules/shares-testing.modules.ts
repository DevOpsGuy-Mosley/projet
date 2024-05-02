import { ThousandsSeparatorModule } from "&app/@core/directives";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { TRANSLATE_MODULES } from "../share.module";
import { RouterTestingModule } from "@angular/router/testing";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MessagesModule } from "primeng/messages";
import { ToastModule } from "primeng/toast";
import { MatIconModule } from "@angular/material/icon";
import { MatStepperModule } from "@angular/material/stepper";

@NgModule({
  declarations: [],
  providers: [],
  imports: [
    ThousandsSeparatorModule,
    RouterTestingModule,
    FormsModule,
    NoopAnimationsModule,
    ReactiveFormsModule,
    HttpClientTestingModule,
    MessagesModule,
    MatStepperModule,
    MatIconModule,
    ToastModule,
    CustomMaterialModule,
    ...TRANSLATE_MODULES,
  ],
  exports: [
    ThousandsSeparatorModule,
    RouterTestingModule,
    FormsModule,
    NoopAnimationsModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatIconModule,
    MessagesModule,
    HttpClientTestingModule,
    ToastModule,
    CustomMaterialModule,
  ],
})
export class SharedTestingModules {}
