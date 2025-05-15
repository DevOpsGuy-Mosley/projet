import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { SignaturePadStandAloneComponent } from "&app/@shares/components/signature-pad/SignaturePadStandAloneComponent";
import {
  Component,
  EventEmitter,
  Inject,
  Input,
  Output,
  ViewChild,
} from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";
import { PreciseInformationComponent } from "../precise-information/precise-information.component";
import { MatDialog } from "@angular/material/dialog";
import { GeneralSubscriptionTermsComponent } from "../general-subscription-terms/general-subscription-terms.component";

@Component({
  selector: "app-forms-summary",
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatExpansionModule,
    TranslateModule,
    MatStepperModule,

    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatRadioModule,
    SignaturePadStandAloneComponent,
    PreciseInformationComponent,
    GeneralSubscriptionTermsComponent,
  ],
  providers: [{ provide: MAT_DATE_LOCALE, useValue: "fr" }],
  templateUrl: "./forms-summary.component.html",
  styleUrl: "./forms-summary.component.scss",
})
export class FormsSummaryComponent {
  @Input() autoSubscriptionForms: FormGroup;
  @Output() EditEvent = new EventEmitter<number>();

  @ViewChild("signature")
  signaturePad: SignaturePadStandAloneComponent;

  signaturePadOptions = {
    canvasBackground: "#fff",
    canvasHeight: 400,
    canvasWidth: 500,
  };

  minDate: Date;

  isUsualdriver = false;
  isCorrectInfoAccepted = false;
  isAccepted = false;
  signselection = "1";
  sign = false;
  signValue = "";

  constructor(
    private translationService: TranslationService,
    private dateAdapter: DateAdapter<Date>,
    private dialog: MatDialog,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.translationService.handleTranslation();
    this._locale = "fr";
    this.dateAdapter.setLocale(this._locale);
  }

  handleEdition(value: number) {
    this.EditEvent.emit(value);
  }

  chkAcceptCorrectInfo(checkaccept: boolean) {
    this.isCorrectInfoAccepted = checkaccept;
  }
  chkaccept(checkaccept: boolean) {
    this.isAccepted = checkaccept;
  }
  linkCorrectInfo() {
    this.dialog.open(PreciseInformationComponent);
  }

  linkTerms() {
    this.dialog.open(GeneralSubscriptionTermsComponent);
  }
  messageReceptionChoice(value: string) {
    console.log("value", value);
  }

  onChange(value: { value: string }) {
    this.signselection = value.value;
  }

  signPadDraw() {
    this.sign = true;
  }

  drawComplete(data: MouseEvent | Touch) {
    const quality = 0.9;
    const imageType = "image/jpeg";
    if (data) {
      this.signValue = this.signaturePad?.toDataURL(imageType, quality);
      this.isAccepted = false;
    } else {
      this.signValue = "";
    }
    this.autoSubscriptionForms.get("formsSummary").patchValue({
      sign: this.signValue,
    });
  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
    this.isAccepted = false;
    this.isCorrectInfoAccepted = false;
  }

  isApproved() {
    return this.isAccepted && this.isCorrectInfoAccepted;
  }
}
