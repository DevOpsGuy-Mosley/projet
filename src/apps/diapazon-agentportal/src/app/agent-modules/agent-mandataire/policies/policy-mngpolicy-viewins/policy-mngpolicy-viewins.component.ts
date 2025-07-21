import { ProfilePolicyResp } from "&app/agent-modules/models/AgentPoliciesDS";
import { IDCardType, Gender } from "&app/agent-modules/models/commonDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { DatePipe } from "@angular/common";
import { Component, Input, OnChanges, SimpleChanges } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";

@Component({
  selector: "app-policy-mngpolicy-viewins",
  templateUrl: "./policy-mngpolicy-viewins.component.html",
  styleUrls: ["./policy-mngpolicy-viewins.component.scss"],
})
export class PolicyMngpolicyViewinsComponent implements OnChanges {
  @Input() profilePolicyResp: ProfilePolicyResp;

  hideRequired = true;
  myFormLifeViewInsured: FormGroup;

  constructor(
    public datepipe: DatePipe,
    private formBuilder: FormBuilder,
    private agentpoliciesservice: AgentpoliciesServiceService,
  ) {
    this.handleFormLifeViewInsured();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.profilePolicyResp = changes.profilePolicyResp.currentValue;
    let idcardtype = "";
    if (
      this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.idCardType ===
      IDCardType.CNI
    ) {
      idcardtype = "CNI";
    } else if (
      this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.idCardType ===
      IDCardType.PASSPORT
    ) {
      idcardtype = "PASSPORT";
    } else if (
      this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.idCardType ===
      IDCardType.PERMIS
    ) {
      idcardtype = "PERMIS";
    } else if (
      this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.idCardType ===
      IDCardType.ATTESTATION
    ) {
      idcardtype = "ATTESTATION";
    } else if (
      this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.idCardType ===
      IDCardType.NON_DEFINI
    ) {
      idcardtype = "NON_DEFINI";
    }

    let gender = "";
    if (
      this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.gender ===
      Gender.Male
    ) {
      gender = "Masculin";
    } else if (
      this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.gender ===
      Gender.Female
    ) {
      gender = "Féminin";
    }

    if (this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.birthdate) {
      this.myFormLifeViewInsured?.patchValue({
        dobFormControl: this.datepipe.transform(
          this.profilePolicyResp?.nonLifeMotorPolicies?.profile.birthdate,
          "dd-MM-yyyy",
        ),
      });
    }

    this.myFormLifeViewInsured?.patchValue({
      lastnameFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.lastname,
      firstnameFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.firstname,
      sexFormControl: gender,
      idnatureFormControl: idcardtype,
      idnumFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.idNumber,
      phoneFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.phone,
      emailFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.email,
      geoaddressFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.address,
      postaladdressFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.postalAddress,
      matrimonialFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured
          ?.matrimonialstatus,
      professionFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.profession,
      structureFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.employer,
      bankaccidFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.rib,
    });

    if (this.profilePolicyResp?.nonLifeMotorPolicies?.bank != null) {
      this.myFormLifeViewInsured?.patchValue({
        banknameFormControl:
          this.profilePolicyResp?.nonLifeMotorPolicies?.bank.label,
      });
    }
  }

  fnInsuredInfo() {
    this.agentpoliciesservice.setsubscriberlastname(
      this.myFormLifeViewInsured?.value.lastnameFormControl,
    );
    this.agentpoliciesservice.setsubscriberfirstname(
      this.myFormLifeViewInsured?.value.firstnameFormControl,
    );
    this.agentpoliciesservice.setDob(
      this.myFormLifeViewInsured?.value.dobFormControl,
    );
    this.agentpoliciesservice.setGender(
      this.myFormLifeViewInsured?.value.sexFormControl,
    );
    this.agentpoliciesservice.setIdnature(
      this.myFormLifeViewInsured?.value.idnatureFormControl,
    );
    this.agentpoliciesservice.setIdCardNo(
      this.myFormLifeViewInsured?.value.idnumFormControl,
    );
    this.agentpoliciesservice.setPhoneNo(
      this.myFormLifeViewInsured?.value.phoneFormControl,
    );
    this.agentpoliciesservice.setEmailId(
      this.myFormLifeViewInsured?.value.emailFormControl,
    );
    this.agentpoliciesservice.setGeographicalAddress(
      this.myFormLifeViewInsured?.value.geoaddressFormControl,
    );
    this.agentpoliciesservice.setMatrimonialstatus(
      this.myFormLifeViewInsured?.value.matrimonialFormControl,
    );
    this.agentpoliciesservice.setStructure(
      this.myFormLifeViewInsured?.value.structureFormControl,
    );
    this.agentpoliciesservice.setProfession(
      this.myFormLifeViewInsured?.value.professionFormControl,
    );
    this.agentpoliciesservice.setBank(
      this.myFormLifeViewInsured?.value.banknameFormControl,
    );
    this.agentpoliciesservice.setBankAccID2(
      this.myFormLifeViewInsured?.value.bankaccidFormControl,
    );
  }

  handleFormLifeViewInsured() {
    this.myFormLifeViewInsured = this.formBuilder.group({
      lastnameFormControl: new FormControl("null"),
      firstnameFormControl: new FormControl("null"),
      dobFormControl: new FormControl("null"),
      sexFormControl: new FormControl("null"),
      idnatureFormControl: new FormControl("null"),
      idnumFormControl: new FormControl("null"),
      phoneFormControl: new FormControl("null"),
      emailFormControl: new FormControl("null"),
      geoaddressFormControl: new FormControl("null"),
      matrimonialFormControl: new FormControl("null"),
      professionFormControl: new FormControl("null"),
      structureFormControl: new FormControl("null"),
      banknameFormControl: new FormControl("null"),
      bankaccidFormControl: new FormControl("null"),
      postaladdressFormControl: new FormControl("null"),
    });
  }
}
