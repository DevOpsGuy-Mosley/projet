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
import { MatDialog } from "@angular/material/dialog";
import { QuoteMngquoteBuyAutoTermsComponent } from "../../quote-mngquote-buy-auto-terms/quote-mngquote-buy-auto-terms.component";
import { QuoteMngquoteBuyAutoCorrectinfoComponent } from "../../quote-mngquote-buy-auto-correctinfo/quote-mngquote-buy-auto-correctinfo.component";

@Component({
  selector: "app-forms-sommary",
  templateUrl: "./forms-sommary.component.html",
  styleUrls: ["./forms-sommary.component.scss"],
})
export class FormsSommaryComponent implements OnInit {
  @Input() subscriptionSteperForms: FormGroup;

  @Output() EditEvent = new EventEmitter<number>();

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
  signed = false;
  signfilename = "Sélectionnez le fichier";
  idfile: Files;
  upload = false;
  tempfile: Files;

  constructor(private dialog: MatDialog) {}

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

    this.signed = true;
    this.subscriptionSteperForms.get("formsSummary").patchValue({
      sign: this.signValue,
    });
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

  signuploadChange(event: Event) {
    const tempfile: Files = uploadFile(event);

    this.idfile = tempfile;
    this.tempfile = tempfile;
    this.signfilename = this.tempfile.name;
    this.upload = true;
  }

  chkaccept(checkaccept: any) {
    this.isAccepted = checkaccept;
  }

  chkAcceptCorrectInfo(checkaccept: any) {
    this.isCorrectInfoAccepted = checkaccept;
  }

  linkTerms() {
    this.dialog.open(QuoteMngquoteBuyAutoTermsComponent);
  }

  linkCorrectInfo() {
    this.dialog.open(QuoteMngquoteBuyAutoCorrectinfoComponent);
  }
}
