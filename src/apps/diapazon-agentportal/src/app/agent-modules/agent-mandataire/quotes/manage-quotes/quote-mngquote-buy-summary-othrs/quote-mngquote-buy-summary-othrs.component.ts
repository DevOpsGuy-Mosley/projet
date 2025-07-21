import {
  Component,
  EventEmitter,
  forwardRef,
  Input,
  Output,
  ViewChild,
} from "@angular/core";
import { FormGroup, NG_VALUE_ACCESSOR } from "@angular/forms";
import { QuoteMngquoteBuyRetraiteTermsComponent } from "../quote-mngquote-buy-retraite-terms/quote-mngquote-buy-retraite-terms.component";
import { Files } from "&app/agent-modules/models/subscriptionDS";

import { ProductCode } from "&app/agent-modules/models";
import { uploadFile } from "&app/@core/utils/upload-file";
import { MatDialog } from "@angular/material/dialog";
import { SignaturePadComponent } from "&app/@shares/components/signature-pad/signature-pad.component";

@Component({
  selector: "app-quote-mngquote-buy-summary-othrs",
  templateUrl: "./quote-mngquote-buy-summary-othrs.component.html",
  styleUrls: ["./quote-mngquote-buy-summary-othrs.component.scss"],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => QuoteMngquoteBuySummaryOthrsComponent),
      multi: true,
    },
  ],
})
export class QuoteMngquoteBuySummaryOthrsComponent {
  @Output() handleInitialPaySummaryForms = new EventEmitter<boolean>();

  @ViewChild("signature")
  signaturePad: SignaturePadComponent;

  signaturePadOptions = {
    canvasBackground: "#fff",
    canvasHeight: 400,
    canvasWidth: 500,
  };

  @Output() EditEvent = new EventEmitter<number>();

  @Input() quoteManagerSteperForms: FormGroup;

  isAccepted = false;
  signValue = "";

  signselection = "1";
  _signature = "";
  signfilename = "Sélectionnez le fichier";
  idfile: Files;

  productcode: string;
  sign = false;
  upload = false;

  constructor(private dialog: MatDialog) {}

  onEdit(indexValue: number) {
    this.EditEvent.emit(indexValue);
  }

  onChange(value: { value: string }) {
    this.signselection = value.value;
  }

  signuploadChange(event: Event) {
    const tempfile: Files = uploadFile(event);

    this.idfile = tempfile;
    this.signfilename = tempfile.name;
    this.upload = true;
  }

  chkaccept(checkaccept: boolean) {
    this.isAccepted = checkaccept;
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
  }

  btnClearSign() {
    this.sign = false;
    this.signaturePad.clear();
    this.isAccepted = false;
  }

  get signature(): string {
    return this._signature;
  }

  set signature(value: string) {
    this._signature = value;
  }

  public writeValue(value: string) {
    if (!value) {
      return;
    }
    this._signature = value;
  }

  public registerOnChange(fn: Event) {
    return fn;
  }

  public clear() {
    this.signature = "";
    this.isAccepted = false;
  }

  linkTerms() {
    this.productcode = sessionStorage?.getItem("prodtcode") || "";

    if (Number(this.productcode) === ProductCode.AZ_ASSUR_RETRAITE) {
      this.dialog.open(QuoteMngquoteBuyRetraiteTermsComponent);
    }
  }

  onSubmitSumary() {
    const currentSignvalue =
      this.signselection === "1" ? this.signValue : this.idfile.content;

    this.quoteManagerSteperForms?.get("buySummaryForms")?.patchValue({
      sign: currentSignvalue,
    });
    this.handleInitialPaySummaryForms.emit();
  }
}
