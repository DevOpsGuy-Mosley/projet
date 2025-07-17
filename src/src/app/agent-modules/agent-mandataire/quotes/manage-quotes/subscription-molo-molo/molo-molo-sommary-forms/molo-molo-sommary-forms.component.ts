import { SubscriptionMoloMoloForms } from "&app/agent-modules/models/molo-molo.module";
import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from "@angular/core";
import { FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";
import { SharedModule } from "../../../../../../@shares/share.module";
import { SignaturePadComponent } from "&app/@shares/components/signature-pad/signature-pad.component";
import { uploadFileByAsync } from "&app/@core/utils/upload-file";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatCheckbox, MatCheckboxModule } from "@angular/material/checkbox";

@Component({
  selector: "app-molo-molo-sommary-forms",
  standalone: true,
  imports: [
    CommonModule,
    MatExpansionModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    TranslateModule,
    MatStepperModule,
    ReactiveFormsModule,
    FormsModule,
    MatRadioModule,
    SharedModule,
    MatToolbarModule,
    MatCheckboxModule,
  ],
  templateUrl: "./molo-molo-sommary-forms.component.html",
  styleUrl: "./molo-molo-sommary-forms.component.scss",
})
export class MoloMoloSommaryFormsComponent {
  @Input() subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;
  @Input() isOtherToSpecify: boolean;
  @Output() EditEvent = new EventEmitter<number>();
  @Output() handleGoTopaymentForm = new EventEmitter<boolean>();

  @ViewChild("signature")
  signaturePad: SignaturePadComponent;

  signfilename = "Sélectionnez le fichier";

  signaturePadOptions = {
    canvasBackground: "#fff",
    canvasHeight: 400,
    canvasWidth: 500,
  };

  idfile: Files;

  tempfile: Files;

  signselection = "1";
  signValue = "";
  upload = false;
  signed = false;
  sign = false;
  isAccepted = false;

  handleEdition(value: number) {
    this.EditEvent.emit(value);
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
    const quality = 0.9;
    const imageType = "image/jpeg";
    if (data) {
      this.signValue = this.signaturePad?.toDataURL(imageType, quality);
      this.isAccepted = false;
      this.signed = true;
      this.subscriptionMoloMoloForms.get("sommaryForms").patchValue({
        ...this.subscriptionMoloMoloForms.get("sommaryForms")?.value,
        sign: this.signValue.split(",")[1],
      });
    } else {
      this.signValue = "";
    }
  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
    this.signed = false;
    this.isAccepted = false;
  }

  async signuploadChange(event: Event) {
    try {
      const tempfiles: Files = await uploadFileByAsync(event);
      this.signfilename = tempfiles.name;
      tempfiles.content = tempfiles.content.split(",")[1];
      this.tempfile = tempfiles;
      this.upload = true;
      this.subscriptionMoloMoloForms.get("sommaryForms").patchValue({
        ...this.subscriptionMoloMoloForms.get("sommaryForms")?.value,
        sign: this.tempfile.content,
      });
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }

  chkaccept(checkaccept: MatCheckbox) {
    this.isAccepted = checkaccept.checked;
  }

  linkTerms() {
    console.log("Link to terms and conditions clicked");
  }

  isEnabled() {
    return (
      this.isAccepted &&
      (this.signed || this.upload) &&
      this.subscriptionMoloMoloForms.get("sommaryForms").valid
    );
  }

  onSubmit() {
    this.handleGoTopaymentForm.emit(true);
  }
}
