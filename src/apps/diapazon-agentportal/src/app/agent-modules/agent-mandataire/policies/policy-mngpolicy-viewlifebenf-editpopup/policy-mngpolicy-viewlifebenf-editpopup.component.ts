import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { ProfilePolicyResp } from "&app/agent-modules/models/AgentPoliciesDS";
import {
  BeneficaryDetailsInfo,
  BeneficaryChangeInfo,
  EditContractCustDtls,
  EditContractRequestInfo,
} from "&app/agent-modules/models/PolicyUpate";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewlifebenf-editpopup",
  templateUrl: "./policy-mngpolicy-viewlifebenf-editpopup.component.html",
  styleUrls: ["./policy-mngpolicy-viewlifebenf-editpopup.component.scss"],
})
export class PolicyMngpolicyViewlifebenfEditpopupComponent implements OnInit {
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
  profilePolicyResp: ProfilePolicyResp;
  mail = "";
  firstname = "";
  lastname = "";

  FGEditBeneficiary: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private agentpolicyservice: AgentpoliciesServiceService,
    private datepipe: DatePipe,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleFGEditBeneficiary();
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.firstname = this.agentpolicyservice.getEditFirstName();
    this.lastname = this.agentpolicyservice.getEditLastName();
    this.mail = this.agentpolicyservice.getEditMail();

    const beneficiary = sessionStorage.getItem("beneficiary");
    if (beneficiary !== null) {
      this.benefInfo = JSON.parse(beneficiary);
    }

    this.benefInfo.forEach((element) => {
      if (
        element.lastName === this.lastname &&
        element.firstName === this.firstname
      ) {
        this.FGEditBeneficiary.patchValue({
          firstnameFormControl: element.firstName,
          lastnameFormControl: element.lastName,
          dobFormControl: element.dob,
          relationFormControl: element.relationship,
          beneficyFormControl: element.percentage,
          emailFormControl: element.email,
          phoneFormControl: element.phone,
        });
        if (element.gender === 0) {
          this.FGEditBeneficiary.patchValue({
            genderFormControl: "Masculin",
          });
        } else if (element.gender === 1) {
          this.FGEditBeneficiary.patchValue({
            genderFormControl: "Féminin",
          });
        }
      }
    });
  }

  btnUpdate() {
    this.benefInfo.forEach((element) => {
      if (
        element.firstName === this.firstname &&
        element.lastName === this.lastname
      ) {
        element.firstName = this.FGEditBeneficiary.value.firstnameFormControl;
        element.lastName = this.FGEditBeneficiary.value.lastnameFormControl;

        if (this.FGEditBeneficiary.value.genderFormControl === "Féminin") {
          element.gender = 1;
        } else if (
          this.FGEditBeneficiary.value.genderFormControl === "Masculin"
        ) {
          element.gender = 0;
        }
        element.relationship = this.FGEditBeneficiary.value.relationFormControl;
        element.percentage = this.FGEditBeneficiary.value.beneficyFormControl;
        element.email = this.FGEditBeneficiary.value.emailFormControl;
        element.phone = this.FGEditBeneficiary.value.phoneFormControl;

        const dOB = this.FGEditBeneficiary.value.dobFormControl;
        element.dob = this.datepipe.transform(dOB, "dd-MM-yyyy") || "";
      }
    });

    sessionStorage.setItem("beneficiary", JSON.stringify(this.benefInfo));
    console.log("update1", this.benefInfo);
    this.dialogRef.close(PolicyMngpolicyViewlifebenfEditpopupComponent);
  }

  btnCancel() {
    this.dialogRef.close(PolicyMngpolicyViewlifebenfEditpopupComponent);
  }

  handleFGEditBeneficiary() {
    this.FGEditBeneficiary = this.formBuilder.group({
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
