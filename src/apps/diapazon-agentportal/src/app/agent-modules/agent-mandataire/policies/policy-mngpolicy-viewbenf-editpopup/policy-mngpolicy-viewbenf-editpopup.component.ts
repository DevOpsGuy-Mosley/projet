import {
  BeneficaryDetailsInfo,
  BeneficaryChangeInfo,
  EditContractCustDtls,
  EditAPAContractRequestInfo,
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
import { MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewbenf-editpopup",
  templateUrl: "./policy-mngpolicy-viewbenf-editpopup.component.html",
  styleUrls: ["./policy-mngpolicy-viewbenf-editpopup.component.scss"],
})
export class PolicyMngpolicyViewbenfEditpopupComponent implements OnInit {
  hideRequired = true;
  mail = "";

  benfInfo: BeneficaryDetailsInfo[] = [];
  beneficaryChangeInfo: BeneficaryChangeInfo = {
    beneficaryChanged: false,
    leagalBeneficary: false,
    beneficaryInfoChangeList: this.benfInfo,
  };

  editContractCustDtls: EditContractCustDtls = {
    eMail: "",
    name: "",
    phoneNumber: "",
  };
  editApaReq: EditAPAContractRequestInfo = {
    custemerMail: "",
    customerDtls: this.editContractCustDtls,
    policyNo: "",
    productType: "",
    sLACategory: 0,
    files: [],
    beneficaryInfo: this.beneficaryChangeInfo,
    insuredChangeInfoList: [],
    contractChangeInfoList: [],
  };

  FGEditBeneficiary: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private agentpolicyservice: AgentpoliciesServiceService,
    private datepipe: DatePipe,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {}

  ngOnInit() {
    this.handleFGEditBeneficiary();
    this.mail = this.agentpolicyservice.getEditMail();
    if (sessionStorage.getItem("beneficiary")) {
      this.benfInfo = JSON.parse(sessionStorage.getItem("beneficiary") || "");
    }

    this.benfInfo.forEach((element) => {
      if (element.email == this.mail) {
        this.FGEditBeneficiary.patchValue({
          firstnameFormControl: element.firstName,
          lastnameFormControl: element.lastName,
          dobFormControl: element.dob,
          relationFormControl: element.relationship,
          beneficyFormControl: element.percentage,
          emailFormControl: element.email,
          phoneFormControl: element.phone,
        });
        if (element.gender == 0) {
          this.FGEditBeneficiary.patchValue({
            genderFormControl: "Masculin",
          });
        } else if (element.gender == 1) {
          this.FGEditBeneficiary.patchValue({
            genderFormControl: "Féminin",
          });
        }
      }
    });
  }

  btnUpdate() {
    this.mail = this.agentpolicyservice.getEditMail();
    this.benfInfo = JSON.parse(sessionStorage.getItem("beneficiary") || "");

    this.benfInfo.forEach((element) => {
      if (element.email == this.mail) {
        element.firstName = this.FGEditBeneficiary.value.firstnameFormControl;
        element.lastName = this.FGEditBeneficiary.value.lastnameFormControl;
        if (this.FGEditBeneficiary.value.genderFormControl == "Féminin") {
          element.gender = 1;
        } else if (
          this.FGEditBeneficiary.value.genderFormControl == "Masculin"
        ) {
          element.gender = 0;
        }

        // element.dob = this.FGEditBeneficiary.value.dobFormControl;
        element.relationship = this.FGEditBeneficiary.value.relationFormControl;
        element.percentage = this.FGEditBeneficiary.value.beneficyFormControl;
        element.email = this.FGEditBeneficiary.value.emailFormControl;
        element.phone = this.FGEditBeneficiary.value.phoneFormControl;

        const dOB = this.FGEditBeneficiary.value.dobFormControl;
        element.dob = this.datepipe.transform(dOB, "dd-MM-yyyy") || "";
      }
    });

    sessionStorage.setItem("beneficiary", JSON.stringify(this.benfInfo));
    this.dialogRef.close(PolicyMngpolicyViewbenfEditpopupComponent);
  }

  btnCancel() {
    this.dialogRef.close(PolicyMngpolicyViewbenfEditpopupComponent);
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
