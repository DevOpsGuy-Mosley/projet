import { SignaturePadComponent } from "&app/@shares/components/signature-pad/signature-pad.component";
import { Component, EventEmitter, Output, ViewChild } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";

@Component({
  selector: "app-policy-mngpolicy-viewprotecta-sumry",
  templateUrl: "./policy-mngpolicy-viewprotecta-sumry.component.html",
  styleUrls: ["./policy-mngpolicy-viewprotecta-sumry.component.scss"],
})
export class PolicyMngpolicyViewprotectaSumryComponent {
  @Output() EditEvent = new EventEmitter<number>();

  @ViewChild("signature")
  signaturePad: SignaturePadComponent;

  signaturePadOptions = {
    canvasBackground: "#fff",
    canvasHeight: 400,
    canvasWidth: 500,
  };

  _signature = "";
  sign = false;
  public propagateChange: Event;

  mail = "";
  pdt = "";
  policyno = "";
  signValue = "";
  fgSummary: FormGroup;
  constructor(private formBuilder: FormBuilder) {
    this.handleFromfgSummary();
  }

  btnEditContractInfo() {
    this.EditEvent.emit(0);
  }

  btnEditSubscriberInfo() {
    this.EditEvent.emit(1);
  }
  btnEditInsurerInfo() {
    this.EditEvent.emit(2);
  }
  btnEditBenificiaryDetails() {
    this.EditEvent.emit(3);
  }

  get signature() {
    return this._signature;
  }

  set signature(value: string) {
    this._signature = value;
    // this.propagateChange(this.signature);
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

  public clear() {
    this.signature = "";
  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
  }

  drawComplete(data: MouseEvent | Touch) {
    const quality = 0.9;
    const imageType = "image/jpeg";
    if (data) {
      this.signValue = this.signaturePad?.toDataURL(imageType, quality);
    } else {
      this.signValue = "";
    }
  }

  handleFromfgSummary() {
    this.fgSummary = this.formBuilder.group({
      txtStatus: new FormControl({ value: "", disabled: true }),
      numDeathCapital: new FormControl({ value: "", disabled: true }),
      numContribution: new FormControl({ value: "", disabled: true }),
      numPeriodicity: new FormControl({ value: "", disabled: true }),
      txtLastName: new FormControl({ value: "", disabled: true }),
      txtFirstName: new FormControl({ value: "", disabled: true }),
      dteDob: new FormControl({ value: "", disabled: true }),
      txtPlaceOfBirth: new FormControl({ value: "", disabled: true }),
      txtSex: new FormControl({ value: "", disabled: true }),
      txtIdCardNature: new FormControl({ value: "", disabled: true }),
      txtIdCardNo: new FormControl({ value: "", disabled: true }),
      phnPhoneNo: new FormControl({ value: "", disabled: true }),
      mailEmailId: new FormControl({ value: "", disabled: true }),
      txtGeographicalAddress: new FormControl({ value: "", disabled: true }),
      txtPostalAddress: new FormControl({ value: "", disabled: true }),
      txtMatrimonialStatus: new FormControl({ value: "", disabled: true }),
      txtProfession: new FormControl({ value: "", disabled: true }),
      txtStructure: new FormControl({ value: "", disabled: true }),
      txtBankName: new FormControl({ value: "", disabled: true }),
      txtAgency: new FormControl({ value: "", disabled: true }),
      txtBankAccID: new FormControl({ value: "", disabled: true }),
      txtLastName2: new FormControl({ value: "", disabled: true }),
      txtFirstName2: new FormControl({ value: "", disabled: true }),
      dteDob2: new FormControl({ value: "", disabled: true }),
      txtPlaceOfBirth2: new FormControl({ value: "", disabled: true }),
      txtSex2: new FormControl({ value: "", disabled: true }),
      txtIdCardNature2: new FormControl({ value: "", disabled: true }),
      txtIdCardNo2: new FormControl({ value: "", disabled: true }),
      phnPhoneNo2: new FormControl({ value: "", disabled: true }),
      mailEmailId2: new FormControl({ value: "", disabled: true }),
      txtGeographicalAddress2: new FormControl({ value: "", disabled: true }),
      txtPostalAddress2: new FormControl({ value: "", disabled: true }),
      txtMatrimonialStatus2: new FormControl({ value: "", disabled: true }),
      txtProfession2: new FormControl({ value: "", disabled: true }),
      txtStructure2: new FormControl({ value: "", disabled: true }),
      txtBankName2: new FormControl({ value: "", disabled: true }),
      txtAgency2: new FormControl({ value: "", disabled: true }),
      benfFormControl: new FormControl({ value: "", disabled: true }),
      txtBankAccID2: new FormControl({ value: "", disabled: true }),
    });
  }
}
