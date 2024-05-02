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
import { QuoteMngquoteBuyApaTermsComponent } from "../quote-mngquote-buy-apa-terms/quote-mngquote-buy-apa-terms.component";
import { CustomerResp, CustomerDS } from "&app/agent-modules/models/CustomerDS";
import { DocType } from "&app/agent-modules/models/InfoServiceDS";
import { ViewapaQuoteResp } from "&app/agent-modules/models/QuotesDS";
import { Beneficiary } from "&app/agent-modules/models/commonDS";
import { Files } from "&app/agent-modules/models/subscriptionDS";

@Component({
  selector: "app-quote-mngquote-buy-apa-summary",
  templateUrl: "./quote-mngquote-buy-apa-summary.component.html",
  styleUrls: ["./quote-mngquote-buy-apa-summary.component.scss"],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => QuoteMngquoteBuyApaSummaryComponent),
      multi: true,
    },
  ],
})
export class QuoteMngquoteBuyApaSummaryComponent {
  @Input() quoteApaSteperForms: FormGroup;
  @Output() handleInitialPaySummaryForms = new EventEmitter<boolean>();

  @Output() EditEvent = new EventEmitter<number>();

  @ViewChild("signature")
  public signaturePad: SignaturePadComponent;
  public signaturePadOptions: NgSignaturePadOptions = {
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };

  public _signature = "";

  public propagateChange: Event;
  signselection = "1";

  file: Files[] = [
    {
      content: "",
      doctype: 0,
      name: "",
    },
  ];

  customerResp: CustomerResp;
  customerDS: CustomerDS;
  signfilename = "Sélectionnez le fichier";
  signValue = "";
  idfile: Files;
  artblBenificiary: Beneficiary[] = [];

  viewapaQuoteResp: ViewapaQuoteResp;
  sign = false;
  upload = false;
  isAccepted = false;

  constructor(private dialog: MatDialog) {}

  onEdit(indexValue: number) {
    this.EditEvent.emit(indexValue);
  }
  radioSignSelection(value: { value: string }) {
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
      this.getFileType(
        tempfile?.name?.split(".")?.pop()?.toUpperCase() as string,
      ) || 0;

    this.idfile = tempfile;
    this.signfilename = tempfile.name;

    this.upload = true;
  }

  getFileType(type: string): DocType {
    const fileTypeMap: { [key: string]: DocType } = {
      CSV: DocType.XLS,
      XLS: DocType.XLS,
      XLSX: DocType.XLSX,
      PDF: DocType.PDF,
      JPG: DocType.JPG,
      PNG: DocType.PNG,
    };

    return fileTypeMap[type] || 0;
  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
    this.isAccepted = false;
    this._signature = "";
  }

  get signature() {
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
    this.propagateChange = fn;
  }

  signPadDraw() {
    this.sign = true;
  }
  drawComplete() {
    this.signValue = this.signaturePad?.toDataURL();
    this.isAccepted = false;
  }
  linkTerms() {
    this.dialog.open(QuoteMngquoteBuyApaTermsComponent);
  }

  chkaccept(checkaccept: boolean) {
    this.isAccepted = checkaccept;
  }

  handleSumaryDetails() {
    const currentSignvalue =
      this.signselection === "1" ? this.signValue : this.idfile.content;
    this.quoteApaSteperForms?.get("buySummaryForms")?.patchValue({
      sign: currentSignvalue,
    });

    this.handleInitialPaySummaryForms.emit(true);
  }
}
