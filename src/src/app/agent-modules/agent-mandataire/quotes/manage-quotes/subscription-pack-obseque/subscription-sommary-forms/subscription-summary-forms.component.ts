import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
} from "@angular/core";
import { MatCardModule } from "@angular/material/card";
import { MatCheckbox, MatCheckboxModule } from "@angular/material/checkbox";
import { MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { TranslateModule } from "@ngx-translate/core";
// import { SharedModule } from "../../../../../../@shares/share.module";
import { SignaturePadComponent } from "&app/@shares/components/signature-pad/signature-pad.component";
import { SubscriptionPackObsequeForms } from "&app/agent-modules/models/pack-obseque.module";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { SignaturePadStandAloneComponent } from "../../../../../../@shares/components/signature-pad/SignaturePadStandAloneComponent";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatIconModule } from "@angular/material/icon";
import { CommonModule } from "@angular/common";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";

@Component({
  selector: "app-subscription-summary-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatDatepickerModule,
    MatExpansionModule,
    MatCheckboxModule,
    TranslateModule,
    MatRadioModule,
    // SharedModule,
    MatToolbarModule,
    MatIconModule,
    SignaturePadStandAloneComponent,
  ],
  templateUrl: "./subscription-summary-forms.component.html",
  styleUrl: "./subscription-summary-forms.component.scss",
})
export class SubscriptionSummaryFormsComponent implements OnChanges {
  @ViewChild("signature")
  signaturePad: SignaturePadComponent;

  @Input()
  subscriptionPackObsequeForms: FormGroup<SubscriptionPackObsequeForms>;

  @Output() goToPayment = new EventEmitter<void>();

  signfilename = "Sélectionnez le fichier";
  summaryForms: any;

  signaturePadOptions = {
    canvasBackground: "#fff",
    canvasHeight: 400,
    canvasWidth: 500,
  };

  signselection = "1";
  signValue = "";
  upload = false;
  signed = false;
  sign = false;
  isAccepted = false;

  constructor(private datePipeTransformService: DatePipeTransformService) {}

  formatDate(date: Date): string {
    return this.datePipeTransformService.dateTransfom(date, "dd/MM/yyyy");
  }

  ngOnChanges(changes: SimpleChanges): void {
    const currentData =
      changes.subscriptionPackObsequeForms.currentValue?.value;
    console.log("Current Data:", currentData);
    this.summaryForms = currentData?.summaryForms || {};
    console.log("Summary Forms:", this.summaryForms);
  }

  onSignPrincipal() {
    console.log("Signature Assuré principal");
  }

  onSignCommercial() {
    console.log("Signature Commercial");
  }

  onPrevious() {
    console.log("Précédent");
  }

  onNext() {
    console.log("Suivant");
  }

  onChange(value: { value: string }) {
    this.signselection = value.value;
    this.upload = false;
    this.signed = false;
  }

  signPadDraw() {
    this.sign = true;
  }

  drawComplete(data: MouseEvent | Touch) {
    console.log("Signature drawn", data);
    // if (data) {
    //   this.signValue = this.signaturePad?.toDataURL(imageType, quality);
    //   this.isAccepted = false;
    //   this.signed = true;
    //   this.subscriptionMoloMoloForms.get("summaryForms").patchValue({
    //     ...this.subscriptionMoloMoloForms.get("summaryForms")?.value,
    //     sign: this.signValue.split(",")[1],
    //   });
    // } else {
    //   this.signValue = "";
    // }
  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
    this.signed = false;
    this.isAccepted = false;
  }

  async signuploadChange(event: Event) {
    console.log("File upload event:", event);
    // try {
    //   const tempfiles: Files = await uploadFileByAsync(event);
    //   this.signfilename = tempfiles.name;
    //   tempfiles.content = tempfiles.content.split(",")[1];
    //   this.tempfile = tempfiles;
    //   this.upload = true;
    //   this.subscriptionMoloMoloForms.get("summaryForms").patchValue({
    //     ...this.subscriptionMoloMoloForms.get("summaryForms")?.value,
    //     sign: this.tempfile.content,
    //   });
    // } catch (err) {
    //   console.error("File upload failed:", err);
    // }
  }

  chkaccept(checkaccept: MatCheckbox) {
    this.isAccepted = checkaccept.checked;
  }

  linkTerms() {
    console.log("Link to terms and conditions clicked");
  }

  gotToNext() {
    this.goToPayment.emit();
  }
}
