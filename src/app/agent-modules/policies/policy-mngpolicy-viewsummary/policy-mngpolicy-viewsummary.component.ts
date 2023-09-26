import { NgSignaturePadOptions, SignaturePadComponent } from '@almothafar/angular-signature-pad';
import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { PolicyMngpolicyViewSucesspopupComponent } from '../policy-mngpolicy-view-sucesspopup/policy-mngpolicy-view-sucesspopup.component';
import { ProfilePolicyResp } from '&app/agent-modules/models/AgentPoliciesDS';
import { BeneficaryChangeInfo, EditContractCustDtls, EditAPAContractRequestInfo, EditContractResponseInfo } from '&app/agent-modules/models/PolicyUpate';
import { Files } from '&app/agent-modules/models/subscriptionDS';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { PolicyUpdateServiceService } from '&app/agent-modules/services/policy-update-service.service';

@Component({
  selector: 'app-policy-mngpolicy-viewsummary',
  templateUrl: './policy-mngpolicy-viewsummary.component.html',
  styleUrls: ['./policy-mngpolicy-viewsummary.component.scss']
})
export class PolicyMngpolicyViewsummaryComponent implements OnInit {


  @Output() EditEvent = new EventEmitter<number>();
  @ViewChild('signature')

  public signaturePad: SignaturePadComponent;
  public signaturePadOptions: NgSignaturePadOptions = { // passed through to szimek/signature_pad constructor
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300
  };

  public _signature: any = null;
  sign: boolean=false;
  public propagateChange: Function;

  filesign:Files[]=[{
    content: '',
    doctype: 0,
    name: ''
  }]
  benfInfo:BeneficaryChangeInfo={
    beneficaryChanged: false,
    leagalBeneficary: false,
    beneficaryInfoChangeList: []
  }

  editContractCustDtls:EditContractCustDtls={
    eMail: '',
    name: '',
    phoneNumber: ''
  }
  editApaReq:EditAPAContractRequestInfo={
    custemerMail: '',
    customerDtls: this.editContractCustDtls,
    policyNo: '',
    productType: '',
    sLACategory: 0,
    files: [],
    beneficaryInfo: this.benfInfo,
    insuredChangeInfoList: [],
    contractChangeInfoList: []
  }
  editContractResponseInfo:EditContractResponseInfo;
  mail:string='';
  pdt:string='';
  policyno:string='';
  phone:string='';
  name:string='';
  profilePolicyResp:ProfilePolicyResp;

  fgSummary=this.formBuilder.group({
    txtDeathCapital:new FormControl({ value: '', disabled: true }),
    txtCapitalIPT:new FormControl({ value: '', disabled: true }),
    txtMedicalFees:new FormControl({ value: '', disabled: true }),
    txtLastName:new FormControl({ value: '', disabled: true }),
    txtFirstName:new FormControl({ value: '', disabled: true }),
    dteDob:new FormControl({ value: '', disabled: true }),
    txtPlaceOfBirth:new FormControl({ value: '', disabled: true }),
    txtSex:new FormControl({ value: '', disabled: true }),
    txtIdCardNature:new FormControl({ value: '', disabled: true }),
    txtIdCardNo:new FormControl({ value: '', disabled: true }),
    phnPhoneNo:new FormControl({ value: '', disabled: true }),
    mailEmailId:new FormControl({ value: '', disabled: true }),
    txtGeographicalAddress:new FormControl({ value: '', disabled: true }),
    txtPostalAddress:new FormControl({ value: '', disabled: true }),
    txtMatrimonialStatus:new FormControl({ value: '', disabled: true }),
    txtProfession:new FormControl({ value: '', disabled: true }),
    txtStructure:new FormControl({ value: '', disabled: true }),
    txtBankName:new FormControl({ value: '', disabled: true }),
    txtAgency:new FormControl({ value: '', disabled: true }),
    txtLastName2:new FormControl({ value: '', disabled: true }),
    txtFirstName2:new FormControl({ value: '', disabled: true }),
    dteDob2:new FormControl({ value: '', disabled: true }),
    txtPlaceOfBirth2:new FormControl({ value: '', disabled: true }),
    txtSex2:new FormControl({ value: '', disabled: true }),
    txtIdCardNature2:new FormControl({ value: '', disabled: true }),
    txtIdCardNo2:new FormControl({ value: '', disabled: true }),
    phnPhoneNo2:new FormControl({ value: '', disabled: true }),
    mailEmailId2:new FormControl({ value: '', disabled: true }),
    txtGeographicalAddress2:new FormControl({ value: '', disabled: true }),
    txtPostalAddress2:new FormControl({ value: '', disabled: true }),
    txtMatrimonialStatus2:new FormControl({ value: '', disabled: true }),
    txtProfession2:new FormControl({ value: '', disabled: true }),
    txtStructure2:new FormControl({ value: '', disabled: true }),
    txtBankName2:new FormControl({ value: '', disabled: true }),
    txtAgency2:new FormControl({ value: '', disabled: true }),

  });

  constructor(private dialog: MatDialog,private formBuilder: FormBuilder,private updateservice:PolicyUpdateServiceService, private agentpoliciesservice: AgentpoliciesServiceService) { }

  ngOnInit(): void {
    
    this.profilePolicyResp = this.agentpoliciesservice.getCustomerPolicyDetails();
   this.mail=sessionStorage.getItem('viewemail')||'';
    this.pdt=sessionStorage.getItem('productName')||'';
    this.phone=sessionStorage.getItem('phone')||'';
    this.name=sessionStorage.getItem('name')||'';
    this.policyno=this.agentpoliciesservice.getContractNum();

  }
  onsteppernext(){

    this.fgSummary.patchValue({
      txtDeathCapital:this.agentpoliciesservice.getdeathcapbind(),
      txtCapitalIPT:this.agentpoliciesservice.getcapitalipt(),
      txtMedicalFees:this.agentpoliciesservice.getmedfee(),

      txtLastName:this.agentpoliciesservice.getsubscriberlastname(),
      txtFirstName:this.agentpoliciesservice.getsubscriberfirstname(),
      dteDob: this.agentpoliciesservice.getDob(),
      txtSex:this.agentpoliciesservice.getGender(),
      txtIdCardNature:this.agentpoliciesservice.getIdnature(),
      txtIdCardNo:this.agentpoliciesservice.getIdCardNo(),
      phnPhoneNo:this.agentpoliciesservice.getPhoneNo(),
      mailEmailId:this.agentpoliciesservice.getEmailId(),
      txtGeographicalAddress:this.agentpoliciesservice.getGeographicalAddress(),
      txtMatrimonialStatus:this.agentpoliciesservice.getMatrimonialstatus(),
      txtProfession:this.agentpoliciesservice.getProfession(),
      txtStructure:this.agentpoliciesservice.getStructure(),
      txtBankName:this.agentpoliciesservice.getBank(),
      txtBankAccID:this.agentpoliciesservice.getBankAccID2()

    })

  }

  btnEditContractInfo(){
    this.EditEvent.emit(0);
  }

  btnEditInsurerInfo(){
    this.EditEvent.emit(1);
  }
  btnEditBenificiaryDetails(){
    this.EditEvent.emit(2);
  }

  get signature(): any {
    return this._signature;
  }

  set signature(value: any) {
    this._signature = value;
    console.log('set signature to ' + this._signature);
    console.log('signature data :');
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

  public registerOnTouched(): void {
    // no-op
  }

  public ngAfterViewInit(): void {
    // this.sign=this.signaturePad.isEmpty();
    // console.log("ddd",this.sign);
  }

  public drawBegin(): void {


  }

  public drawComplete(): void {

  }

  public clear(): void {
    this.signature = '';
  }

  signPadDraw(sign:any){
    console.log('Begin Drawing',sign);

  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign=false;
  }

  fnSummarySubmit(){

    this.editApaReq=JSON.parse(this.updateservice.g_fnGetViewApaReq());
    const data = this.signaturePad.toDataURL('image/jpeg', 0.5);
    let tempfile: Files = {
      content: '',
      doctype: 0,
      name: ''
    }
    tempfile.content=data;
    tempfile.name='Signature'
    tempfile.doctype=4;
    this.filesign=[];
    this.filesign.push(tempfile)

    this.editApaReq.files=this.filesign;
    this.editApaReq.productType=this.profilePolicyResp.nonLifeMotorPolicies.product.label;
    this.editApaReq.custemerMail=this.profilePolicyResp.nonLifeMotorPolicies.profile.email;
 
    this.editApaReq.policyNo=this.profilePolicyResp.nonLifeMotorPolicies.contractNumber;
    this.editApaReq.customerDtls.eMail=this.profilePolicyResp.nonLifeMotorPolicies.profile.email;
    this.editApaReq.customerDtls.name=this.profilePolicyResp.nonLifeMotorPolicies.profile.firstname + " " + this.profilePolicyResp.nonLifeMotorPolicies.profile.lastname;
    this.editApaReq.customerDtls.phoneNumber=this.profilePolicyResp.nonLifeMotorPolicies.profile.phone;
    

  console.log("req5",JSON.stringify(this.editApaReq));

  (this.updateservice.UpdateApaPolicy(this.editApaReq)).subscribe(async data => {
    this.editContractResponseInfo = data;
    if (this.editContractResponseInfo.apistatus) {
      let dialogRef = this.dialog.open(
        PolicyMngpolicyViewSucesspopupComponent
      );
     
    }
    console.log(this.editContractResponseInfo)
  });


  }


  }


