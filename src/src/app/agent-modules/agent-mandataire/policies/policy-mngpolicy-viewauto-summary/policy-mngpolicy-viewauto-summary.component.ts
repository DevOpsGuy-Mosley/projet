import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  QueryList,
  SimpleChanges,
  ViewChild,
  ViewChildren,
} from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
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
import { MatDialog } from "@angular/material/dialog";
import { SignaturePadComponent } from "&app/@shares/components/signature-pad/signature-pad.component";
import { SignatureFieldComponent } from "&app/@shares/components/signature-pad/signature-field/signature-field.component";

@Component({
  selector: "app-policy-mngpolicy-viewauto-summary",
  templateUrl: "./policy-mngpolicy-viewauto-summary.component.html",
  styleUrls: ["./policy-mngpolicy-viewauto-summary.component.scss"],
})
export class PolicyMngpolicyViewautoSummaryComponent
  implements OnInit, OnChanges
{
  @Input() policyno: string;
  @Input() profilePolicyResp: ProfilePolicyResp;

  @Output() EditEvent = new EventEmitter<number>();

  @ViewChild("signature")
  signaturePad: SignaturePadComponent;
  @ViewChildren(SignatureFieldComponent)
  sigs: QueryList<SignatureFieldComponent>;

  signaturePadOptions = {
    canvasBackground: "#fff",
    canvasHeight: 400,
    canvasWidth: 500,
  };

  _signature = "";
  sign = false;
  public propagateChange: Event;
  pdtcode: string;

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

  fgSummary: FormGroup;

  optionsubsribed = "";
  durationofcontract: number;
  guarantee: string;
  signValue = "";

  constructor(
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private updateservice: PolicyUpdateServiceService,
    private agentpoliciesservice: AgentpoliciesServiceService,
  ) {}

  ngOnInit() {
    this.handleFgSummary();
    this.pdtcode = sessionStorage.getItem("productcode") || "";
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.profilePolicyResp = changes.profilePolicyResp.currentValue;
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

  signPadDraw() {
    this.sign = true;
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

  onsteppernext() {
    this.optionsubsribed = this.agentpoliciesservice.getoptionsubscribed();
    this.durationofcontract = this.agentpoliciesservice.getdurationofcontract();
    this.guarantee = this.agentpoliciesservice.getguarantee();
    this.fgSummary.patchValue({
      txtOptionSubscribed: this.optionsubsribed,
      txtDurationOfTheContract: this.durationofcontract.toString(),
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
      txtNoOfSeats: this.agentpoliciesservice.getNoOfSeats().toString(),
      txtNewValue: this.agentpoliciesservice.getNewValue().toString(),
      txtMarketvalue: this.agentpoliciesservice.getMarketvalue().toString(),
    });
  }

  fnSummarySubmit() {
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

    this.updateservice
      .UpdateAutoPolicy(this.editAutoReq)
      .subscribe(async (data: EditContractResponseInfo) => {
        this.editContractResponseInfo = data;
        if (this.editContractResponseInfo.apistatus) {
          this.dialog.open(PolicyMngpolicyViewSucesspopupComponent);
        }
      });
  }

  handleFgSummary() {
    this.fgSummary = this.formBuilder.group({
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
  }
}
