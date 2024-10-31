import {
  Component,
  EventEmitter,
  Inject,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
} from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { PolicyMngpolicyViewbenfAddpopupComponent } from "../policy-mngpolicy-viewbenf-addpopup/policy-mngpolicy-viewbenf-addpopup.component";
import { PolicyMngpolicyViewbenfEditpopupComponent } from "../policy-mngpolicy-viewbenf-editpopup/policy-mngpolicy-viewbenf-editpopup.component";
import { ProfilePolicyResp } from "&app/agent-modules/models/AgentPoliciesDS";
import {
  BeneficaryDetailsInfo,
  BeneficaryChangeInfo,
  EditContractCustDtls,
  EditAPAContractRequestInfo,
} from "&app/agent-modules/models/PolicyUpate";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { PolicyUpdateServiceService } from "&app/agent-modules/services/policy-update-service.service";
import { Beneficiary } from "&app/agent-modules/models/commonDS";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { MatDialog } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewbenf",
  templateUrl: "./policy-mngpolicy-viewbenf.component.html",
  styleUrls: ["./policy-mngpolicy-viewbenf.component.scss"],
})
export class PolicyMngpolicyViewbenfComponent implements OnChanges, OnDestroy {
  @Output() BeneficiaryEvent = new EventEmitter<boolean>();
  @Output() SelectBeneficiaryEvent = new EventEmitter<boolean>();
  @Input() profilePolicyResp: ProfilePolicyResp;

  benef: number;
  add = false;
  addbenf = false;
  nochange = false;
  benefy: Beneficiary[];
  addbenfflag = false;
  ngSelect = "LEGAL";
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

  count = 0;

  myFormInfoBenef: FormGroup;

  type = true;

  contractNum = "";
  email = "";

  benfchange = false;
  legalbenf: boolean;

  legal = false;
  benfInfo: BeneficaryDetailsInfo[] = [];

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

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialog,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private updateservice: PolicyUpdateServiceService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handlemFormInfoBenef();
    translateCalendar(this._locale, this._adapter);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.profilePolicyResp = changes.profilePolicyResp.currentValue;

    this.profilePolicyResp?.nonLifeMotorPolicies?.beneficiary.forEach(
      (element) => {
        this.benef = element.percentageOfDistribution;
        if (this.benef === 100) {
          this.add = false;
        }
      },
    );

    if (
      this.profilePolicyResp?.nonLifeMotorPolicies?.beneficiary.length === 0
    ) {
      this.myFormInfoBenef.patchValue({
        txtbenficiary: "Legal Beneficiary",
      });
    } else if (
      this.profilePolicyResp?.nonLifeMotorPolicies?.beneficiary.length != 0 &&
      this.benef <= 100
    ) {
      this.myFormInfoBenef.patchValue({
        txtbenficiary: "Add Beneficiary",
      });
    }
  }

  btnDelete(firstname: string, lastname: string) {
    this.editApaReq.beneficaryInfo.beneficaryChanged = true;
    this.editApaReq.beneficaryInfo.leagalBeneficary = false;

    this.benefInfo.forEach((element, index) => {
      if (element.firstName === firstname && element.lastName === lastname)
        this.benefInfo.splice(index, 1);
    });

    let beneficiarypercentage = 0;

    this.benefInfo.forEach((element) => {
      beneficiarypercentage =
        beneficiarypercentage + Number(element.percentage);
    });

    if (beneficiarypercentage === 100) {
      this.BeneficiaryEvent.emit(true);
      this.add = false;
    } else {
      this.BeneficiaryEvent.emit(false);
      this.add = true;
    }
    sessionStorage.setItem("beneficiary", JSON.stringify(this.benefInfo));
  }

  AddBenefy() {
    this.editApaReq.beneficaryInfo.beneficaryChanged = true;
    const dialogRef = this.dialog.open(
      PolicyMngpolicyViewbenfAddpopupComponent,
    );

    dialogRef.afterClosed().subscribe(() => {
      this.addbenf = true;

      this.benefInfo = JSON.parse(sessionStorage.getItem("beneficiary") || "");
      this.benfchange = JSON.parse(
        sessionStorage.getItem("beneficiarychange") || "",
      );

      let beneficiarypercentage = 0;

      this.benefInfo.forEach((element) => {
        beneficiarypercentage =
          beneficiarypercentage + Number(element.percentage);
      });

      if (beneficiarypercentage === 100) {
        this.BeneficiaryEvent.emit(true);
        this.add = false;
      } else {
        this.BeneficiaryEvent.emit(false);
      }
    });
  }
  onbenefchange(value: string) {
    this.benfchange = true;

    if (value === "LEGAL") {
      this.legalbenf = true;
      this.SelectBeneficiaryEvent.emit(true);
      this.addbenf = false;
      this.add = false;
    } else if (value === "BENEFICIAIRE") {
      this.legalbenf = false;
      this.SelectBeneficiaryEvent.emit(false);

      this.nochange = false;
      this.addbenf = true;
      this.add = true;

      this.profilePolicyResp.lifePolicies.beneficiary.forEach((element) => {
        const tempbenefinfo: BeneficaryDetailsInfo = {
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

        tempbenefinfo.firstName = element.firstname;
        tempbenefinfo.lastName = element.lastname;

        if (element.gender === "FEMALE") {
          tempbenefinfo.gender = 1;
        } else if (element.gender === "MALE") {
          tempbenefinfo.gender = 0;
        }
        tempbenefinfo.percentage = JSON.stringify(
          element.percentageOfDistribution,
        );
        tempbenefinfo.dob = element.birthdate;
        tempbenefinfo.relationship = element.relationshipCode;
        tempbenefinfo.email = element.email;
        tempbenefinfo.phone = element.phone;
        this.benefInfo = [];
        this.benefInfo.push(tempbenefinfo);
      });

      sessionStorage.setItem("beneficiary", JSON.stringify(this.benefInfo));
    } else if (value === "No Changes") {
      this.add = false;
      this.addbenf = false;
      this.SelectBeneficiaryEvent.emit(true);
      this.contractNum = this.agentpoliciesservice.getContractNum();
      this.email = sessionStorage.getItem("viewemail") || "";

      this.benefy = this.profilePolicyResp.lifePolicies.beneficiary;

      if (this.profilePolicyResp.lifePolicies.beneficiary.length === 0) {
        this.nochange = false;
      } else {
        this.nochange = true;
      }
    }
  }

  onModify(data: boolean) {
    this.type = !data;
  }

  btnEdit(firstname: string, lastname: string, email: string) {
    this.editApaReq.beneficaryInfo.beneficaryChanged = true;
    this.editApaReq.beneficaryInfo.leagalBeneficary = false;

    this.add = true;
    this.agentpoliciesservice.setEditFirstName(firstname);
    this.agentpoliciesservice.setEditLastName(lastname);
    this.agentpoliciesservice.setEditMail(email);

    const dialogRef = this.dialog.open(
      PolicyMngpolicyViewbenfEditpopupComponent,
    );

    dialogRef.afterClosed().subscribe(() => {
      this.benefInfo = JSON.parse(sessionStorage.getItem("beneficiary") || "");
      let beneficiarypercentage = 0;

      this.benefInfo.forEach((element) => {
        beneficiarypercentage =
          beneficiarypercentage + Number(element.percentage);
      });

      if (beneficiarypercentage === 100) {
        this.BeneficiaryEvent.emit(true);
        this.add = false;
      } else {
        this.BeneficiaryEvent.emit(false);
      }
    });
  }

  fnBeneficiaryInfo() {
    this.editApaReq = JSON.parse(this.updateservice.g_fnGetViewApaReq());
    this.editApaReq.beneficaryInfo.beneficaryInfoChangeList = this.benefInfo;
    this.editApaReq.beneficaryInfo.beneficaryChanged = this.benfchange;
    this.editApaReq.beneficaryInfo.leagalBeneficary = this.legalbenf;
    this.updateservice.g_fnSetViewApaReq(JSON.stringify(this.editApaReq));
  }

  ngOnDestroy() {
    sessionStorage.removeItem("beneficiary");
  }

  handlemFormInfoBenef() {
    this.myFormInfoBenef = this.formBuilder.group({
      ddnbenficiary: new FormControl(""),
      txtbenficiary: new FormControl(""),
    });
  }
}
