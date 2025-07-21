import { translateCalendar } from "&app/@core/utils/translate-calendar";
import {
  BeneficaryDetailsInfo,
  BeneficaryChangeInfo,
  EditContractCustDtls,
  EditContractRequestInfo,
} from "&app/agent-modules/models/PolicyUpate";
import { DatePipe } from "@angular/common";
import { Component, Inject } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewlifebenf-addpopup",
  templateUrl: "./policy-mngpolicy-viewlifebenf-addpopup.component.html",
  styleUrls: ["./policy-mngpolicy-viewlifebenf-addpopup.component.scss"],
})
export class PolicyMngpolicyViewlifebenfAddpopupComponent {
  hideRequired = true;
  benefInfo: BeneficaryDetailsInfo[] = [];
  beneficaryChangeInfo: BeneficaryChangeInfo = {
    beneficaryChanged: false,
    leagalBeneficary: false,
    beneficaryInfoChangeList: this.benefInfo,
  };

  editContractCustDtls: EditContractCustDtls = {
    eMail: "",
    name: "",
    phoneNumber: "",
  };
  editContractReq: EditContractRequestInfo = {
    custemerMail: "",
    customerDtls: this.editContractCustDtls,
    policyNo: "",
    productType: "",
    sLACategory: 6,
    beneficaryInfo: this.beneficaryChangeInfo,
    files: [],
    subscriberChangeInfoList: [],
    insuredChangeInfoList: [],
    statusChangeInfoList: [],
    contribuitionChangeInfo: [],
  };

  myFormAddBenef: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handlemyFormAddBenef();
    this.dateAdapter.setLocale("en-GB");
    translateCalendar(this._locale, this._adapter);
  }

  OnCancel() {
    this.dialogRef.close(PolicyMngpolicyViewlifebenfAddpopupComponent);
  }
  onAdd() {
    const tempbeneficiary: BeneficaryDetailsInfo = {
      currntTickcout: "",
      firstName: "",
      lastName: "",
      gender: 0,
      percentage: "",
      dob: "",
      relationship: "",
      relationShipIndex: 0,
      beneficiaryType: "",
      email: "",
      phone: "",
    };

    const date = new Date();
    const tickcount = date.getTime() * 10000 + 621355968000000000;

    tempbeneficiary.currntTickcout = tickcount.toString();
    tempbeneficiary.firstName = this.myFormAddBenef.value.firstnameFormControl;
    tempbeneficiary.lastName = this.myFormAddBenef.value.lastnameFormControl;
    if (this.myFormAddBenef.value.genderFormControl === "Féminin") {
      tempbeneficiary.gender = 1;
    } else if (this.myFormAddBenef.value.genderFormControl === "Masculin") {
      tempbeneficiary.gender = 0;
    }

    tempbeneficiary.relationship =
      this.myFormAddBenef.value.relationFormControl;
    tempbeneficiary.percentage = this.myFormAddBenef.value.beneficyFormControl;
    tempbeneficiary.email = this.myFormAddBenef.value.emailFormControl;
    tempbeneficiary.phone = this.myFormAddBenef.value.phoneFormControl;
    tempbeneficiary.beneficiaryType = "Add Beneficiary";

    const dOB = this.myFormAddBenef.value.dobFormControl;
    tempbeneficiary.dob = this.datepipe.transform(dOB, "yyyy-MM-dd") || "";

    if (sessionStorage.getItem("beneficiary") != null) {
      this.benefInfo = JSON.parse(sessionStorage.getItem("beneficiary") || "");
    }

    this.benefInfo.push(tempbeneficiary);

    this.editContractReq.beneficaryInfo.beneficaryChanged = true;
    sessionStorage.setItem("beneficiary", JSON.stringify(this.benefInfo));
    sessionStorage.setItem(
      "beneficiarychange",
      JSON.stringify(this.editContractReq.beneficaryInfo.beneficaryChanged),
    );

    this.dialogRef.close(PolicyMngpolicyViewlifebenfAddpopupComponent);
  }

  handlemyFormAddBenef() {
    this.myFormAddBenef = this.formBuilder.group({
      firstnameFormControl: new FormControl("", [Validators.required]),
      lastnameFormControl: new FormControl("", [Validators.required]),
      genderFormControl: new FormControl("", [Validators.required]),
      dobFormControl: new FormControl("", [Validators.required]),
      relationFormControl: new FormControl("", [Validators.required]),
      beneficyFormControl: new FormControl("", [Validators.required]),
      emailFormControl: new FormControl("", [
        Validators.required,
        Validators.email,
      ]),
      phoneFormControl: new FormControl("", [
        Validators.required,
        Validators.pattern("[0-9]\\d{9}"),
      ]),
    });
  }
}
