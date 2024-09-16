import { uploadFile } from "&app/@core/utils/upload-file";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import {
  SignaturePadComponent,
  NgSignaturePadOptions,
} from "@almothafar/angular-signature-pad";
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { QuoteMngquoteBuyAutoTermsComponent } from "../../quote-mngquote-buy-auto-terms/quote-mngquote-buy-auto-terms.component";
import { MatDialog } from "@angular/material/dialog";
import { QuoteMngquoteBuyAutoCorrectinfoComponent } from "../../quote-mngquote-buy-auto-correctinfo/quote-mngquote-buy-auto-correctinfo.component";

@Component({
  selector: "app-forms-sommary",
  templateUrl: "./forms-sommary.component.html",
  styleUrls: ["./forms-sommary.component.scss"],
})
export class FormsSommaryComponent implements OnInit {
  @Input() subscriptionSteperForms: FormGroup;

  @Output() EditEvent = new EventEmitter<number>();
  @Output() AcceptEvent = new EventEmitter<boolean>();

  @ViewChild("signature")
  public signaturePad: SignaturePadComponent;
  public signaturePadOptions: NgSignaturePadOptions = {
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };

  minDate: Date;
  maxDate: Date;

  signselection = "1";
  signValue = "";
  sign = false;
  isCorrectInfoAccepted = false;
  isAccepted = false;
  _signature = "";

  signfilename = "Sélectionnez le fichier";
  idfile: Files;
  upload = false;
  tempfile: Files;

  // constructor(private dialog: MatDialog) {}

  ngOnInit() {
    this.handleDateOptimale();
  }

  handleDateOptimale() {
    this.minDate = new Date();
    this.maxDate = new Date();
    this.minDate.setDate(this.minDate.getDate() + 1);
    this.maxDate.setDate(this.minDate.getDate() + 90);
  }

  handleEdition(value: number) {
    this.EditEvent.emit(value);
  }

  signPadDraw() {
    this.sign = true;
  }

  drawComplete() {
    this.signValue = this.signaturePad?.toDataURL();
  }

  onChange(value: { value: string }) {
    this.signselection = value.value;
  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
    this.isAccepted = !this.isAccepted;
    this.isCorrectInfoAccepted = !this.isCorrectInfoAccepted;
  }

  signuploadChange(event: Event) {
    const tempfile: Files = uploadFile(event);

    this.idfile = tempfile;
    this.tempfile = tempfile;
    this.signfilename = this.tempfile.name;
    this.upload = true;
  }

  chkaccept(checkaccept: any) {
    this.isAccepted = checkaccept;
    if (checkaccept === true && (this.sign === true || this.upload === true)) {
      this.AcceptEvent.emit(true);
    } else if (
      checkaccept === false &&
      (this.sign === false || this.upload === false)
    ) {
      this.AcceptEvent.emit(false);
    }
  }

  chkAcceptCorrectInfo(checkaccept: any) {
    this.isCorrectInfoAccepted = checkaccept;
    if (checkaccept === true && (this.sign === true || this.upload === true)) {
      this.AcceptEvent.emit(true);
    } else if (
      checkaccept === false &&
      (this.sign === false || this.upload === false)
    ) {
      this.AcceptEvent.emit(false);
    }
  }

  linkTerms() {
    // this.dialog.open(QuoteMngquoteBuyAutoTermsComponent);
  }

  linkCorrectInfo() {
    // this.dialog.open(QuoteMngquoteBuyAutoCorrectinfoComponent);
  }
}
