import { NgSignaturePadOptions, SignaturePadComponent } from '@almothafar/angular-signature-pad';
import { DatePipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { PolicyMngpolicyViewSucesspopupComponent } from '../policy-mngpolicy-view-sucesspopup/policy-mngpolicy-view-sucesspopup.component';
import { ProfilePolicyResp } from '&app/agent-modules/models/AgentPoliciesDS';
import { BeneficaryChangeInfo, EditContactChangeInfo, EditContractCustDtls, EditContractRequestInfo, EditContractResponseInfo } from '&app/agent-modules/models/PolicyUpate';
import { Files } from '&app/agent-modules/models/subscriptionDS';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { PolicyUpdateServiceService } from '&app/agent-modules/services/policy-update-service.service';


@Component({
  selector: 'app-policy-mngpolicy-viewlifesummary',
  templateUrl: './policy-mngpolicy-viewlifesummary.component.html',
  styleUrls: ['./policy-mngpolicy-viewlifesummary.component.scss']

})

export class PolicyMngpolicyViewlifesummaryComponent implements OnInit {


  @Output() EditEvent = new EventEmitter<number>();
  @ViewChild('signature')

  public signaturePad: SignaturePadComponent;
  public signaturePadOptions: NgSignaturePadOptions = { // passed through to szimek/signature_pad constructor
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300
  };

  beneficaryChangeInfo:BeneficaryChangeInfo={
    beneficaryChanged: false,
    leagalBeneficary: false,
    beneficaryInfoChangeList: []
  }
  insuredInfo:EditContactChangeInfo[]=[];
  editContractCustDtls:EditContractCustDtls={
    eMail: '',
    name: '',
    phoneNumber: ''
  }
  editContractReq:EditContractRequestInfo={
    custemerMail: '',
    customerDtls: this.editContractCustDtls,
    policyNo: '',
    productType: '',
    sLACategory: 6,
    beneficaryInfo: this.beneficaryChangeInfo,
    files: [],
    subscriberChangeInfoList: [],
    insuredChangeInfoList:[],
    statusChangeInfoList: [],
    contribuitionChangeInfo: []
}

  editContractResponseInfo:EditContractResponseInfo;

  public _signature: any = null;
  sign: boolean=false;
  public propagateChange: Function;

  filesign:Files[]=[{
    content: '',
    doctype: 0,
    name: ''
  }]

  profilePolicyResp:ProfilePolicyResp;

  mail:string='';
  pdt:string='';
  policyno:string='';

  fgSummary=this.formBuilder.group({

    txtStatus:new FormControl({ value: '', disabled: true }),
    numDeathCapital:new FormControl({ value: '', disabled: true }),
    numContribution:new FormControl({ value: '', disabled: true }),
    numPeriodicity:new FormControl({ value: '', disabled: true }),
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
    txtBankAccID:new FormControl({ value: '', disabled: true }),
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
    benfFormControl:new FormControl({ value: '', disabled: true }),
    txtBankAccID2:new FormControl({ value: '', disabled: true }),

  });



  constructor(private dialog: MatDialog,private formBuilder: FormBuilder,private agentpoliciesservice: AgentpoliciesServiceService,public datepipe: DatePipe,private updateservice:PolicyUpdateServiceService) { }

  ngOnInit(): void {

    this.mail=sessionStorage.getItem('viewemail')||'';
    this.pdt=sessionStorage.getItem('productName')||'';
    this.policyno=this.agentpoliciesservice.getContractNum();

  }

  onsteppernext() {


    this.fgSummary.patchValue({
      txtStatus: this.agentpoliciesservice.getstatusbind(),
      numPeriodicity: this.agentpoliciesservice.getperiodicitybind(),
      numDeathCapital:this.agentpoliciesservice.getdeathcapbind() ,
      numContribution:this.agentpoliciesservice.getcontrbtnbind(),

        txtLastName:this.agentpoliciesservice.getsubscriberlastname(),
        txtFirstName:this.agentpoliciesservice.getsubscriberfirstname(),
        dteDob: this.agentpoliciesservice.getDob(),
        txtPlaceOfBirth:this.agentpoliciesservice.getPlaceOfBirth(),
        txtSex:this.agentpoliciesservice.getGender(),
        txtIdCardNature:this.agentpoliciesservice.getIdnature(),
        txtIdCardNo:this.agentpoliciesservice.getIdCardNo(),
        phnPhoneNo:this.agentpoliciesservice.getPhoneNo(),
        mailEmailId:this.agentpoliciesservice.getEmailId(),
        txtGeographicalAddress:this.agentpoliciesservice.getGeographicalAddress(),
        txtPostalAddress:this.agentpoliciesservice.getPostalAddress(),
        txtMatrimonialStatus:this.agentpoliciesservice.getMatrimonialstatus(),
        txtProfession:this.agentpoliciesservice.getProfession(),
        txtStructure:this.agentpoliciesservice.getStructure(),
        txtBankName:this.agentpoliciesservice.getBank(),
        txtAgency:this.agentpoliciesservice.getAgency(),
        txtBankAccID:this.agentpoliciesservice.getBankAccID2(),

        txtLastName2:this.agentpoliciesservice.getsubscriberlastname2(),
        txtFirstName2:this.agentpoliciesservice.getsubscriberfirstname2(),
        dteDob2: this.agentpoliciesservice.getDob2(),
        txtPlaceOfBirth2:this.agentpoliciesservice.getPlaceOfBirth2(),
        txtSex2:this.agentpoliciesservice.getGender2(),
        txtIdCardNature2:this.agentpoliciesservice.getIdnature2(),
        txtIdCardNo2:this.agentpoliciesservice.getIdCardNo2(),
        phnPhoneNo2:this.agentpoliciesservice.getPhoneNo2(),
        mailEmailId2:this.agentpoliciesservice.getEmailId2(),
        txtGeographicalAddress2:this.agentpoliciesservice.getGeographicalAddress2(),
        txtPostalAddress2:this.agentpoliciesservice.getPostalAddress2(),
        txtMatrimonialStatus2:this.agentpoliciesservice.getMatrimonialstatus2(),
        txtProfession2:this.agentpoliciesservice.getProfession2(),
        txtStructure2:this.agentpoliciesservice.getStructure2(),
        txtBankName2:this.agentpoliciesservice.getBank2(),
        txtAgency2:this.agentpoliciesservice.getAgency2(),
        txtBankAccID2:this.agentpoliciesservice.getBankAccID22(),
      });

  // }




  }
  btnEditContractInfo(){
    this.EditEvent.emit(0);
  }

  btnEditSubscriberInfo(){
    this.EditEvent.emit(1);
  }
  btnEditInsurerInfo(){
    this.EditEvent.emit(2);
  }
  btnEditBenificiaryDetails(){
    this.EditEvent.emit(3);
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

    this.profilePolicyResp = this.agentpoliciesservice.getCustomerPolicyDetails();

    this.editContractReq=JSON.parse(this.updateservice.g_fnGetViewLifeReq());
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

  this.editContractReq.files=this.filesign;
  this.editContractReq.productType=this.pdt;

  this.editContractReq.custemerMail=this.profilePolicyResp.lifePolicies.profile.email;
  this.editContractReq.policyNo=this.profilePolicyResp.lifePolicies.contractNumber;
  this.editContractReq.customerDtls.eMail=this.profilePolicyResp.lifePolicies.profile.email;
  this.editContractReq.customerDtls.name=this.profilePolicyResp.lifePolicies.profile.firstname;
  this.editContractReq.customerDtls.phoneNumber=this.profilePolicyResp.lifePolicies.profile.phone;

  if(this.profilePolicyResp.lifePolicies.plan.productModel.productType.label=='SAVING'){
    this.editContractReq.sLACategory=6;
  }
  else if(this.profilePolicyResp.lifePolicies.plan.productModel.productType.label=='FUNERAL'){
    this.editContractReq.sLACategory=3;
  }


  console.log("req5",this.editContractReq);
  console.log("requestjson",JSON.stringify(this.editContractReq));

    (this.updateservice.UpdateLifePolicy(this.editContractReq)).subscribe(async data => {
      this.editContractResponseInfo = data;
      if (this.editContractResponseInfo.apistatus) {

        let dialogRef = this.dialog.open(
          PolicyMngpolicyViewSucesspopupComponent
        );
      }

    });


  }

}
