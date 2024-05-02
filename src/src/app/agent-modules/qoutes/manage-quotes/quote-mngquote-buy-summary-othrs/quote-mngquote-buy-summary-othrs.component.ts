import {
  NgSignaturePadOptions,
  SignaturePadComponent,
} from "@almothafar/angular-signature-pad";
import {
  Component,
  EventEmitter,
  forwardRef,
  Input,
  Output,
  ViewChild,
} from "@angular/core";
import { FormGroup, NG_VALUE_ACCESSOR } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { QuoteMngquoteBuyRetraiteTermsComponent } from "../quote-mngquote-buy-retraite-terms/quote-mngquote-buy-retraite-terms.component";
import { DocType } from "&app/agent-modules/models/InfoServiceDS";
import { Files } from "&app/agent-modules/models/subscriptionDS";

import { ProductCode } from "&app/agent-modules/models";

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
  @ViewChild("signature") public signaturePad: SignaturePadComponent;
  @Output() handleInitialPaySummaryForms = new EventEmitter<boolean>();

  public signaturePadOptions: NgSignaturePadOptions = {
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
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
    const tempfile: Files = {
      content: "",
      doctype: 0,
      name: "",
    };
    const target = event.target as HTMLInputElement;
    const file: File = (target.files as FileList)[0];

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (reader.result != null) {
        tempfile.content = reader.result.toString() || "";
      }
    };
    tempfile.name = file.name as string;

    tempfile.doctype =
      this?.getFileType(
        tempfile?.name?.split(".")?.pop()?.toUpperCase() as string,
      ) || 0;

    this.idfile = tempfile;
    this.signfilename = tempfile.name;
    this.upload = true;
  }

  getFileType(type: string) {
    if (type === "CSV" || type === "XLS") {
      return DocType.XLS;
    }
    if (type === "XLSX") {
      return DocType.XLSX;
    }
    if (type === "PDF") {
      return DocType.PDF;
    }
    if (type === "JPG") {
      return DocType.JPG;
    }
    if (type === "PNG") {
      return DocType.PNG;
    }
    return 0;
  }
  chkaccept(checkaccept: boolean) {
    this.isAccepted = checkaccept;
  }
  signPadDraw() {
    this.sign = true;
  }
  drawComplete() {
    this.signValue = this.signaturePad?.toDataURL();
    this.isAccepted = false;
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
