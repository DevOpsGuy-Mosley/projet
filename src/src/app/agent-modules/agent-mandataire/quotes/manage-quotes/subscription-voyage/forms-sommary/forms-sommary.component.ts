import { uploadFileByAsync } from "&app/@core/utils/upload-file";
import { Files } from "&app/agent-modules/models/subscriptionDS";

import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { QuoteMngquoteBuyAutoTermsComponent } from "../../quote-mngquote-buy-auto-terms/quote-mngquote-buy-auto-terms.component";
import { QuoteMngquoteBuyAutoCorrectinfoComponent } from "../../quote-mngquote-buy-auto-correctinfo/quote-mngquote-buy-auto-correctinfo.component";
import { SignaturePadComponent } from "&app/@shares/components/signature-pad/signature-pad.component";
import { MatCheckbox } from "@angular/material/checkbox";

@Component({
  selector: "app-forms-sommary",
  templateUrl: "./forms-sommary.component.html",
  styleUrls: ["./forms-sommary.component.scss"],
})
export class FormsSommaryComponent {
  @Input() subscriptionSteperForms: FormGroup;

  @Output() EditEvent = new EventEmitter<number>();
  @Output() handlePaySummaryForms = new EventEmitter<boolean>();

  @ViewChild("signature")
  signaturePad: SignaturePadComponent;

  signaturePadOptions = {
    canvasBackground: "#fff",
    canvasHeight: 400,
    canvasWidth: 500,
  };

  minDate = new Date();
  maxDate: Date;

  signselection = "1";
  signValue = "";
  sign = false;
  isCorrectInfoAccepted = false;
  isAccepted = false;
  _signature = "";
  signed = false;
  signfilename = "Sélectionnez le fichier";
  idfile: Files;
  upload = false;
  tempfile: Files;

  constructor(private dialog: MatDialog) {}

  handleEdition(value: number) {
    this.EditEvent.emit(value);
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
      this.upload = false;
      this.signed = true;

      this.subscriptionSteperForms.get("formsSummary").patchValue({
        sign: this.signValue,
      });
    } else {
      this.signValue = "";
    }
  }

  onChange(value: { value: string }) {
    this.signselection = value.value;
    this.upload = false;
    this.signed = false;
  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
    this.signed = false;
    this.isAccepted = false;
    this.isCorrectInfoAccepted = false;
  }

  get effectiveDateErrors() {
    const field = this.subscriptionSteperForms
      ?.get("formsSummary")
      ?.get("effectiveDate");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field.errors?.["matDatepickerMax"]) {
        return "matDatepickerMax";
      }
    }
    return undefined;
  }

  async signuploadChange(event: Event) {
    try {
      const tempfile: Files = await uploadFileByAsync(event);
      this.idfile = tempfile;
      this.tempfile = tempfile;
      this.signfilename = this.tempfile.name;
      this.upload = true;
      this.signed = false;
      this.subscriptionSteperForms.get("formsSummary").patchValue({
        sign: this.tempfile.content,
      });
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }

  chkaccept(checkaccept: MatCheckbox) {
    this.isAccepted = checkaccept.checked;
  }

  chkAcceptCorrectInfo(checkaccept: MatCheckbox) {
    this.isCorrectInfoAccepted = checkaccept.checked;
  }

  linkTerms() {
    this.dialog.open(QuoteMngquoteBuyAutoTermsComponent);
  }

  linkCorrectInfo() {
    this.dialog.open(QuoteMngquoteBuyAutoCorrectinfoComponent);
  }

  onToGoNext() {
    this.handlePaySummaryForms.emit();
  }
}
