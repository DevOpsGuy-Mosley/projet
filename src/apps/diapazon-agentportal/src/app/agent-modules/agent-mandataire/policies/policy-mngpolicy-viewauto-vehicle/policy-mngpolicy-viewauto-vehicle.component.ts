import { ProfilePolicyResp } from "&app/agent-modules/models/AgentPoliciesDS";
import {
  EditContactChangeInfo,
  EditContractCustDtls,
  EditAutoContractRequestInfo,
} from "&app/agent-modules/models/PolicyUpate";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { PolicyUpdateServiceService } from "&app/agent-modules/services/policy-update-service.service";
import { CurrencyPipe } from "@angular/common";
import { Component, Input, OnChanges, SimpleChanges } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";

@Component({
  selector: "app-policy-mngpolicy-viewauto-vehicle",
  templateUrl: "./policy-mngpolicy-viewauto-vehicle.component.html",
  styleUrls: ["./policy-mngpolicy-viewauto-vehicle.component.scss"],
})
export class PolicyMngpolicyViewautoVehicleComponent implements OnChanges {
  @Input() profilePolicyResp: ProfilePolicyResp;

  hideRequired = true;
  registerno = true;
  vehicleInfo: EditContactChangeInfo[] = [];

  editContractCustDtls: EditContractCustDtls = {
    eMail: "",
    name: "",
    phoneNumber: "",
  };

  editAutoReq: EditAutoContractRequestInfo = {
    custemerMail: "",
    customerDtls: this.editContractCustDtls,
    policyNo: "",
    productType: "",
    sLACategory: 0,
    files: [],
    subscriberChangeInfoList: [],
    vehicleChangeInfoList: this.vehicleInfo,
    contratDurationChangeInfo: [],
  };

  myFormViewVehicle: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private updateservice: PolicyUpdateServiceService,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private currencypipe: CurrencyPipe,
  ) {
    this.handleFormViewVehicle();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.profilePolicyResp = changes.profilePolicyResp.currentValue;

    if (this.profilePolicyResp?.nonLifeMotorPolicies?.annexe.valeurNeuve) {
      this.myFormViewVehicle.patchValue(
        {
          txtNewValue: this.currencypipe.transform(
            this.profilePolicyResp?.nonLifeMotorPolicies?.annexe.valeurNeuve
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );
    }
    if (this.profilePolicyResp?.nonLifeMotorPolicies?.annexe.valeurVenale) {
      this.myFormViewVehicle.patchValue(
        {
          txtMarketValue: this.currencypipe.transform(
            this.profilePolicyResp?.nonLifeMotorPolicies?.annexe.valeurVenale
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );
    }

    this.myFormViewVehicle.patchValue({
      txtMake: this.profilePolicyResp?.nonLifeMotorPolicies?.annexe.marque,
      txtModel: this.profilePolicyResp?.nonLifeMotorPolicies?.annexe.modele,
      txtRegistrationNo:
        this.profilePolicyResp?.nonLifeMotorPolicies?.annexe.registration,
      txtTax: this.profilePolicyResp?.nonLifeMotorPolicies?.tax.toString(),
      txtFuel: this.profilePolicyResp?.nonLifeMotorPolicies?.annexe.energy,
      txtNumberofSeats:
        this.profilePolicyResp?.nonLifeMotorPolicies?.annexe.numberSeats,
    });
  }

  onRegisterModify(data: boolean) {
    this.registerno = !data;

    if (this.vehicleInfo.some((x) => x.changeHead === "Registration Number")) {
      if (this.profilePolicyResp?.nonLifeMotorPolicies?.profile != null) {
        const editRegNo: EditContactChangeInfo = {
          changeHead: "Registration Number",
          oldValue: "",
          newValue: "",
        };
        this.vehicleInfo.push(editRegNo);
      } else {
        const editRegNo: EditContactChangeInfo = {
          changeHead: "Registration Number",
          oldValue: "",
          newValue: "",
        };
        this.vehicleInfo.push(editRegNo);
      }
    }

    this.myFormViewVehicle
      .get("txtRegistrationNo")
      ?.valueChanges.subscribe((selectedValue: string) => {
        this.vehicleInfo.forEach((x) => {
          if (x.changeHead === "Registration Number") {
            x.newValue = selectedValue;
          }
        });
      });
  }

  fnVehicleInfo() {
    this.agentpoliciesservice.setMake(this.myFormViewVehicle.value.txtMake);
    this.agentpoliciesservice.setModel(this.myFormViewVehicle.value.txtModel);
    this.agentpoliciesservice.setRegno(
      this.myFormViewVehicle.value.txtRegistrationNo,
    );
    this.agentpoliciesservice.setTax(this.myFormViewVehicle.value.txtTax);
    this.agentpoliciesservice.setFuel(this.myFormViewVehicle.value.txtFuel);
    this.agentpoliciesservice.setNoOfSeats(
      Number(this.myFormViewVehicle.value.txtNumberofSeats),
    );
    this.agentpoliciesservice.setNewValue(
      Number(this.myFormViewVehicle.value.txtNewValue),
    );
    this.agentpoliciesservice.setMarketvalue(
      Number(this.myFormViewVehicle.value.txtMarketValue),
    );

    this.editAutoReq = JSON.parse(this.updateservice.g_fnGetViewAutoReq());
    this.editAutoReq.vehicleChangeInfoList = this.vehicleInfo;
    this.updateservice.g_fnSetViewAutoReq(JSON.stringify(this.editAutoReq));
  }

  handleFormViewVehicle() {
    this.myFormViewVehicle = this.formBuilder.group({
      txtMake: new FormControl("", [Validators.required]),
      txtModel: new FormControl("", [Validators.required]),
      txtRegistrationNo: new FormControl("", [Validators.required]),
      txtTax: new FormControl("", [Validators.required]),
      txtFuel: new FormControl("", [Validators.required]),
      txtNumberofSeats: new FormControl("", [Validators.required]),
      txtNewValue: new FormControl("", [Validators.required]),
      txtMarketValue: new FormControl("", [Validators.required]),
    });
  }
}
