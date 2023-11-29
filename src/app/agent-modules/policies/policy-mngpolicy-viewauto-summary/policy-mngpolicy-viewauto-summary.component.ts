import {
  NgSignaturePadOptions,
  SignaturePadComponent,
} from "@almothafar/angular-signature-pad";
import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { PolicyMngpolicyViewSucesspopupComponent } from "../policy-mngpolicy-view-sucesspopup/policy-mngpolicy-view-sucesspopup.component";
import { ProfilePolicyResp } from "&app/agent-modules/models/AgentPoliciesDS";
import {
  EditContractCustDtls,
  EditAutoContractRequestInfo,
  EditContractResponseInfo,
} from "&app/agent-modules/models/PolicyUpate";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { PolicyUpdateServiceService } from "&app/agent-modules/services/policy-update-service.service";

@Component({
  selector: "app-policy-mngpolicy-viewauto-summary",
  templateUrl: "./policy-mngpolicy-viewauto-summary.component.html",
  styleUrls: ["./policy-mngpolicy-viewauto-summary.component.scss"],
})
export class PolicyMngpolicyViewautoSummaryComponent implements OnInit {
  @Output() EditEvent = new EventEmitter<number>();
  @ViewChild("signature")
  public signaturePad: SignaturePadComponent;
  public signaturePadOptions: NgSignaturePadOptions = {
    // passed through to szimek/signature_pad constructor
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };
  profilePolicyResp: ProfilePolicyResp;
  public _signature: any = null;
  sign = false;
  public propagateChange: any;
  pdtcode: any;

  filesign: Files[] = [
    {
      content: "",
      doctype: 0,
      name: "",
    },
  ];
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
    vehicleChangeInfoList: [],
    contratDurationChangeInfo: [],
  };

  editContractResponseInfo: EditContractResponseInfo;

  fgSummary = this.formBuilder.group({
    txtOptionSubscribed: new FormControl({ value: "", disabled: true }),
    txtDurationOfTheContract: new FormControl({ value: "", disabled: true }),
    txtGuarantees: new FormControl({ value: "", disabled: true }),
    txtLastName: new FormControl({ value: "", disabled: true }),
    txtFirstName: new FormControl({ value: "", disabled: true }),
    dteDob: new FormControl({ value: "", disabled: true }),
    txtSex: new FormControl({ value: "", disabled: true }),
    txtIdCardNature: new FormControl({ value: "", disabled: true }),
    txtIdCardNo: new FormControl({ value: "", disabled: true }),
    phnPhoneNo: new FormControl({ value: "", disabled: true }),
    mailEmailId: new FormControl({ value: "", disabled: true }),
    txtGeographicalAddress: new FormControl({ value: "", disabled: true }),
    txtMatrimonialStatus: new FormControl({ value: "", disabled: true }),
    txtProfession: new FormControl({ value: "", disabled: true }),
    txtStructure: new FormControl({ value: "", disabled: true }),
    txtBankName: new FormControl({ value: "", disabled: true }),
    txtAgency: new FormControl({ value: "", disabled: true }),
    txtBankAccountID: new FormControl({ value: "", disabled: true }),
    txtMake: new FormControl({ value: "", disabled: true }),
    txtModel: new FormControl({ value: "", disabled: true }),
    txtRegistrationNo: new FormControl({ value: "", disabled: true }),
    txtTax: new FormControl({ value: "", disabled: true }),
    txtFuel: new FormControl({ value: "", disabled: true }),
    txtNoOfSeats: new FormControl({ value: "", disabled: true }),
    txtNewValue: new FormControl({ value: "", disabled: true }),
    txtMarketvalue: new FormControl({ value: "", disabled: true }),
  });
  optionsubsribed = "";
  durationofcontract: number;
  guarantee: any;

  constructor(
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private updateservice: PolicyUpdateServiceService,
    private agentpoliciesservice: AgentpoliciesServiceService
  ) {}

  ngOnInit(): void {
    this.pdtcode = sessionStorage.getItem("productcode") || "";
    console.log("pdtcde", this.pdtcode);
  }

  btnEditContractInfo() {
    this.EditEvent.emit(0);
  }
  btnEditSubscriberInfo() {
    this.EditEvent.emit(1);
  }
  btnEditVehicleInfo() {
    this.EditEvent.emit(2);
  }

  get signature(): any {
    return this._signature;
  }

  set signature(value: any) {
    this._signature = value;
    console.log("set signature to " + this._signature);
    console.log("signature data :");
    this.propagateChange(this.signature);
  }

  public writeValue(value: any): void {
    if (!value) {
      return;
    }
    this._signature = value;
  }

  public registerOnChange(fn: any): void {
    this.propagateChange = fn;
  }

  public clear(): void {
    this.signature = "";
  }

  signPadDraw(sign: any) {
    console.log("Begin Drawing", sign);
    this.sign = true;
    console.log(this.sign);
  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
  }

  onsteppernext() {
    this.optionsubsribed = this.agentpoliciesservice.getoptionsubscribed();
    this.durationofcontract = this.agentpoliciesservice.getdurationofcontract();
    this.guarantee = this.agentpoliciesservice.getguarantee();
    this.fgSummary.patchValue({
      txtOptionSubscribed: this.optionsubsribed,
      txtDurationOfTheContract: this.durationofcontract,
      txtGuarantees: this.guarantee,
      txtLastName: this.agentpoliciesservice.getsubscriberlastname(),
      txtFirstName: this.agentpoliciesservice.getsubscriberfirstname(),
      dteDob: this.agentpoliciesservice.getDob(),
      txtSex: this.agentpoliciesservice.getGender(),
      txtIdCardNature: this.agentpoliciesservice.getIdnature(),
      txtIdCardNo: this.agentpoliciesservice.getIdCardNo(),
      phnPhoneNo: this.agentpoliciesservice.getPhoneNo(),
      mailEmailId: this.agentpoliciesservice.getEmailId(),
      txtGeographicalAddress:
        this.agentpoliciesservice.getGeographicalAddress(),
      txtMatrimonialStatus: this.agentpoliciesservice.getMatrimonialstatus(),
      txtProfession: this.agentpoliciesservice.getProfession(),
      txtStructure: this.agentpoliciesservice.getStructure(),
      txtBankName: this.agentpoliciesservice.getBank(),
      txtAgency: this.agentpoliciesservice.getAgency(),
      txtBankAccountID: this.agentpoliciesservice.getBankAccID2(),
      txtMake: this.agentpoliciesservice.getMake(),
      txtModel: this.agentpoliciesservice.getModel(),
      txtRegistrationNo: this.agentpoliciesservice.getRegno(),
      txtTax: this.agentpoliciesservice.getTax(),
      txtFuel: this.agentpoliciesservice.getFuel(),
      txtNoOfSeats: this.agentpoliciesservice.getNoOfSeats(),
      txtNewValue: this.agentpoliciesservice.getNewValue(),
      txtMarketvalue: this.agentpoliciesservice.getMarketvalue(),
    });
  }

  fnSummarySubmit() {
    this.profilePolicyResp =
      this.agentpoliciesservice.getCustomerPolicyDetails();

    this.editAutoReq = JSON.parse(this.updateservice.g_fnGetViewAutoReq());
    const data = this.signaturePad.toDataURL("image/jpeg", 0.5);
    const tempfile: Files = {
      content: "",
      doctype: 0,
      name: "",
    };
    tempfile.content = data;
    tempfile.name = "Signature";
    tempfile.doctype = 4;
    this.filesign = [];
    this.filesign.push(tempfile);

    this.editAutoReq.files = this.filesign;

    this.editAutoReq.custemerMail =
      this.profilePolicyResp.nonLifeMotorPolicies.profile.email;
    this.editAutoReq.productType =
      this.profilePolicyResp.nonLifeMotorPolicies.product.productType.label;
    this.editAutoReq.customerDtls.eMail =
      this.profilePolicyResp.nonLifeMotorPolicies.profile.email;
    this.editAutoReq.customerDtls.name =
      this.profilePolicyResp.nonLifeMotorPolicies.profile.firstname +
      " " +
      this.profilePolicyResp.nonLifeMotorPolicies.profile.lastname;
    this.editAutoReq.customerDtls.phoneNumber =
      this.profilePolicyResp.nonLifeMotorPolicies.profile.phone;
    this.editAutoReq.policyNo =
      this.profilePolicyResp.nonLifeMotorPolicies.contractNumber;

    if (
      this.profilePolicyResp.nonLifeMotorPolicies.product.productType.label ==
      "AUTO"
    ) {
      this.editAutoReq.sLACategory = 2;
    } else if (
      this.profilePolicyResp.nonLifeMotorPolicies.product.productType.label ==
      "MOTO"
    ) {
      this.editAutoReq.sLACategory = 5;
    }

    console.log("req5", JSON.stringify(this.editAutoReq));

    this.updateservice
      .UpdateAutoPolicy(this.editAutoReq)
      .subscribe(async data => {
        this.editContractResponseInfo = data;
        if (this.editContractResponseInfo.apistatus) {
          this.dialog.open(PolicyMngpolicyViewSucesspopupComponent);
        }
        console.log(this.editContractResponseInfo);
      });
  }
}
