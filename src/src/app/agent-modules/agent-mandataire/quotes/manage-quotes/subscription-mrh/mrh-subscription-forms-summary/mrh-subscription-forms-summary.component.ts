import { uploadFile } from "&app/@core/utils/upload-file";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import {
  NgSignaturePadOptions,
  SignaturePadComponent,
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
import { MatCheckboxChange } from "@angular/material/checkbox";

@Component({
  selector: "app-mrh-subscription-forms-summary",
  templateUrl: "./mrh-subscription-forms-summary.component.html",
  styleUrls: ["./mrh-subscription-forms-summary.component.scss"],
})
export class MrhSubscriptionFormsSummaryComponent implements OnInit {
  @Input() subscriptionSteperForms: FormGroup;

  @Output() EditEvent = new EventEmitter<number>();

  @ViewChild("signature")
  public signaturePad: SignaturePadComponent;
  signaturePadOptions: NgSignaturePadOptions = {
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };

  idfile: Files;

  minDate = new Date();

  signselection = "1";
  signed = false;
  isAccepted = false;
  signValue = "";
  signfilename = "Sélectionnez le fichier";
  upload = false;

  isCorrectInfoAccepted = false;

  constructor() {}

  ngOnInit(): void {}

  handleEdition(value: number) {
    this.EditEvent.emit(value);
  }

  onChange(value: { value: string }) {
    this.signselection = value.value;
    if (this.signselection === "1") {
      this.signed = false;
    } else if (this.signselection === "2") {
      this.upload = false;
    }
  }

  signPadDraw() {
    this.signed = true;
  }

  drawComplete() {
    this.signValue = this.signaturePad?.toDataURL();
    this.isAccepted = false;
    this.subscriptionSteperForms
      ?.get("mrhSubscriptionFormsSummary")
      .patchValue({
        sign: this.signValue,
      });
  }

  btnClearSign() {
    this.signed = false;
    this.signaturePad.clear();
    this.isAccepted = false;
    this.signValue = "";
  }

  signuploadChange(event: Event) {
    const tempfile: Files = uploadFile(event);
    this.idfile = tempfile;
    this.signfilename = tempfile.name;
    this.upload = true;

    setTimeout(() => {
      this.subscriptionSteperForms
        ?.get("mrhSubscriptionFormsSummary")
        .patchValue({
          sign: tempfile.content,
        });
    }, 1000);
  }

  chkaccept(checkaccept: MatCheckboxChange) {
    this.isAccepted = checkaccept.checked;
  }

  chkAcceptCorrectInfo(checkaccept: MatCheckboxChange) {
    this.isCorrectInfoAccepted = checkaccept.checked;
  }

  onSubmited() {
    console.log(
      "mrhSubscriptionFormsSummary value",
      this.subscriptionSteperForms?.get("mrhSubscriptionFormsSummary")?.value,
    );
  }
}
