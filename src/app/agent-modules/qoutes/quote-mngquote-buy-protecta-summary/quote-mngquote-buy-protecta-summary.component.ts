import { NgSignaturePadOptions, SignaturePadComponent } from '@almothafar/angular-signature-pad';
import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, forwardRef, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, NG_VALUE_ACCESSOR, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MessageService } from 'primeng/api';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { QuoteMngquoteBuyProtectaTermsComponent } from '../quote-mngquote-buy-protecta-terms/quote-mngquote-buy-protecta-terms.component';
import { QuoteMngquoteLifeconcludepopupComponent } from '../quote-mngquote-lifeconcludepopup/quote-mngquote-lifeconcludepopup.component';
import { CustomerResp } from '&app/agent-modules/models/CustomerDS';
import { DocType } from '&app/agent-modules/models/InfoServiceDS';
import { QuoteDetailsResp, ViewprotectaQuoteResp } from '&app/agent-modules/models/QuotesDS';
import { Files, BuypolicyDocuments, Payment, Insured, LifeSubscriptionRequest, ConcludSubsLife, GetPolicyContractnoLifeReq } from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';


@Component({
  selector: 'app-quote-mngquote-buy-protecta-summary',
  templateUrl: './quote-mngquote-buy-protecta-summary.component.html',
  styleUrls: ['./quote-mngquote-buy-protecta-summary.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => QuoteMngquoteBuyProtectaSummaryComponent),
      multi: true,
    },
    MessageService
  ],
})
export class QuoteMngquoteBuyProtectaSummaryComponent implements OnInit {
  @Output() EditEvent = new EventEmitter<number>();
  @Output() AcceptEvent = new EventEmitter<boolean>();
  @Output() CancerValueEvent = new EventEmitter<boolean>();
  @ViewChild('signature')
  public signaturePad: SignaturePadComponent;

  public signaturePadOptions: NgSignaturePadOptions = {
    // passed through to szimek/signature_pad constructor
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };

  cancervalue:string;
  valuecancer:boolean=false;
  heartdiseasevalue:string;
  valueheartdisease:boolean=false;
  amount: string = '';
  signselection: string = '1';
  signfilename: string = 'Sélectionnez le fichier';
  idfile:Files;

  quoteDetailsResp: QuoteDetailsResp;
  customerResp:CustomerResp;

  file:Files[]=[{
    content: '',
    doctype: 0,
    name: ''
  }]

  buypolicyDocuments:BuypolicyDocuments={
    files: this.file,
    sign: ''
  }
  payment:Payment={
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: ''
  }
  insureddata:Insured={
    identityDocumentCode: '',
    principal: false,
    sign: '',
    bloodPressure: '',
    weight: 0,
    height: 0,
    birthdate: '',
    email: '',
    phone: '',
    lastname: '',
    firstname: '',
    title: '',
    gender: '',
    identityDocumentNumber: '',
    healthResponses: []
  }
  lifeSubscriptionRequest: LifeSubscriptionRequest = {
    subscriberEmail: '',
    planCode: 0,
    bankCode: 'CI001',
    bankBranchCode: '10001',
    accountNumber: '01234567891234',
    monthlyContribution: 0,
    annualDeathPremium: 0,
    guaranteedCapital: 0,
    periodicity: '',
    durationOfContribution: 0,
    retirementAge: 0,
    insureds: [],
    beneficiaries: [],
    payment: this.payment,
    representativeAgentCode: ''
  }
  concludSubsLife:ConcludSubsLife={
    cutomerEmailId: '',
    quoteID: '',
    docTypeName: '',
    totalAmount: 0,
    productCode: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    lifeSubscriptionRequestObj: this.lifeSubscriptionRequest
  }
  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: ''
  };
  getPolicyContractnoLifeReq:GetPolicyContractnoLifeReq={
    customerEmail: '',
    productCode: '',
    buypolicyDocuments: this.buypolicyDocuments,
    subscriptionProductType: 0,
    lifeSubscriptionRequest: this.lifeSubscriptionRequest,
    quoteid: ''
  }

  // idfile:Files;

  viewprotectaQuoteResp: ViewprotectaQuoteResp;

  fGprotectaSummary = this.formBuilder.group({
    txtAgent: new FormControl({ value: '', disabled: true }),
    txtTitle: new FormControl({ value: '', disabled: true }),
    txtFirstname: new FormControl({ value: '', disabled: true }),
    txtLastname: new FormControl({ value: '', disabled: true }),
    txtGender: new FormControl({ value: '', disabled: true }),
    txtIddoc: new FormControl({ value: '', disabled: true }),
    txtDocno: new FormControl({ value: '', disabled: true }),
    txtUploaddoc: new FormControl({ value: '', disabled: true }),
    numAnualPremium: new FormControl({ value: '', disabled: true }),
    numGuaranteedCapital: new FormControl({ value: '', disabled: true }),
    dateEffective: new FormControl({ value: '', disabled: true }),
    dateDue: new FormControl({ value: '', disabled: true }),
    numHeight: new FormControl({ value: '', disabled: true }),
    numWeight: new FormControl({ value: '', disabled: true }),
    numBP: new FormControl({ value: '', disabled: true }),
    txtCancer: new FormControl({ value: '', disabled: true }),
    txtHeartDisease: new FormControl({ value: '', disabled: true }),
    txtCommonDisease: new FormControl({ value: '', disabled: true }),
    txtPulmonaryDisease: new FormControl({ value: '', disabled: true }),
    txtHiv: new FormControl({ value: '', disabled: true }),
    txtBenf: new FormControl({ value: '', disabled: true }),
    txtAccpt: new FormControl(false, Validators.pattern('true')),

  });

  public _signature: any = null;

  public propagateChange: Function;
  sign: boolean = false;
  upload: boolean = false;

  constructor(
    private dialog: MatDialog,private quotebuyService:QuoteBuyServiceService,
    private formBuilder: FormBuilder,
    private currencypipe: CurrencyPipe, private quoteservice: QuoteServiceService,private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.viewprotectaQuoteResp=this.quoteservice.getProtectaQuoteDetails();
  }

  public ngAfterViewInit() {
    // this.secondSig = this.sigs.find((sig, index) => index === 1);
  }

  btnEditAgntInfo() {
    this.EditEvent.emit(0);
  }
  btnEditPrsnlInfo() {
    this.EditEvent.emit(1);
  }
  btnEditcntctInfo() {
    this.EditEvent.emit(2);
  }
  btnEditmdcldtls() {
    this.EditEvent.emit(3);
  }
  btnEditbnfshrdtls() {
    this.EditEvent.emit(4);
  }

  signuploadChange(event: any) {
    console.log(event);
       let tempfile:Files={
         content: '',
         doctype: 0,
         name: ''
       }
       const file = event.target.files[0];
       const reader = new FileReader();
       reader.readAsDataURL(file);
       reader.onload = () => {
           if(reader.result!=null){
             tempfile.content=reader.result.toString() || '';
           }
       };
       console.log(this.idfile,"idfile");
       tempfile.doctype=this.getFileType((event.target.files[0].name.split('.').pop()).toUpperCase()) || 0;
       tempfile.name=event.target.files[0].name;
       this.idfile=tempfile;
       this.signfilename=tempfile.name;
       console.log(this.idfile);
       this.upload = true;
  }

  getFileType(type: string) {
    if(type=="CSV" || type=="XLS"){
      return DocType.XLS
    }
    if(type=="XLSX"){
      return DocType.XLSX
    }
    if(type=="PDF"){
      return DocType.PDF
    }
    if(type=="JPG"){
      return DocType.JPG
    }
    if(type=="PNG"){
      return DocType.PNG
    }
    return 0;
  }

  chkaccept(checkaccept: boolean) {
    console.log('chk', checkaccept);


    this.cancervalue=JSON.parse(sessionStorage.getItem('cancervalue')||'');
    console.log("cancer",this.cancervalue);

    this.heartdiseasevalue=JSON.parse(sessionStorage.getItem('heartdiseasevalue')||'');
    console.log("heart",this.heartdiseasevalue);

    console.log("chkaccept",checkaccept);
    console.log("sign",this.sign);
    console.log("upload",this.upload);

   if (checkaccept == true && (this.sign == true || this.upload == true) && ((this.cancervalue=="Yes" && this.heartdiseasevalue=="Yes") || (this.cancervalue=="Yes" || this.heartdiseasevalue=="Yes")))  {
      console.log('ddd');
      this.CancerValueEvent.emit(true);
    }

    else if(checkaccept == true && (this.sign == true || this.upload == true) && (this.cancervalue=="No" || this.heartdiseasevalue=="No")){
      this.AcceptEvent.emit(true);
    }

  }
  signPadDraw(sign: any) {
    console.log('Begin Drawing', sign);
    this.sign = true;
    console.log(this.sign);
  }
  btnClearSign() {
    this.sign = false;
    this.signaturePad.clear();
  }



  fnSumaryDtls() {
     const data = this.signaturePad.toDataURL('image/jpeg', 0.5);
     console.log("sign",data)
     this.getPolicyContractnoLifeReq=JSON.parse(this.quotebuyService.g_fnGetprotectabuyreq());
     this.insureddata= this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds[0]

    if (this.signselection == '1') {
      this.getPolicyContractnoLifeReq.buypolicyDocuments.sign = data;
      this.insureddata.sign = data;
      console.log("ins",this.insureddata);
    }
    else {
      this.getPolicyContractnoLifeReq.buypolicyDocuments.sign = this.idfile.content;
      this.insureddata.sign = this.idfile.content;
    }


    this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds[0]=this.insureddata;

    console.log("D",this.getPolicyContractnoLifeReq);
    this.quotebuyService.g_fnSetprotectabuyreq(JSON.stringify(this.getPolicyContractnoLifeReq));
  }

  onsteppernext() {
    this.agentDtls=JSON.parse(sessionStorage.getItem('agentdetails') || '' );

      if((sessionStorage.getItem('buyprotecta'))!=null)
      {
     this.customerResp = JSON.parse(sessionStorage.getItem('buyprotecta') || '');
      }

    this.fGprotectaSummary.patchValue({
      txtAgent:this.agentDtls.codedp,
      txtTitle: sessionStorage.getItem('title') || '',
      txtFirstname: this.customerResp.customerdetails.firstName,
      txtLastname: this.customerResp.customerdetails.lastName,
      txtGender: sessionStorage.getItem('gender') || '',
      dobFormControl: sessionStorage.getItem('dob') || '',
      txtIddoc: sessionStorage.getItem('iddoc') || '',
      txtDocno: sessionStorage.getItem('docno') || '',
      txtUploaddoc: sessionStorage.getItem('uploaddoc') || '',
      numAnualPremium:this.currencypipe.transform(this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle.toString().replace(/\D/g,'').replace(/^ +/,''),'CAD','','1.0-0','fr'),
      numGuaranteedCapital:this.currencypipe.transform(this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.capital_garanti.toString().replace(/\D/g,'').replace(/^ +/,''),'CAD','','1.0-0','fr'),
      dateEffective:sessionStorage.getItem("effdate")||'',
      dateDue: sessionStorage.getItem("duedate")||'',
      numHeight: sessionStorage.getItem('height') || '',
      numWeight: sessionStorage.getItem('weight') || '',
      numBP: sessionStorage.getItem('BP') || '',
      txtCancer: sessionStorage.getItem('cancervalue') || '',
      txtHeartDisease: sessionStorage.getItem('heartdiseasevalue') || '',
      txtCommonDisease: sessionStorage.getItem('commondiseasevalue') || '',
      txtPulmonaryDisease: sessionStorage.getItem('pulmnrydisease') || '',
      txtHiv:sessionStorage.getItem('hivdisease') || '',
      txtBenf: sessionStorage.getItem('benef') || '',
    });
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
    console.log('Begin Drawing');
  }

  public clear(): void {
    this.signature = '';
  }
  onChange(value: any) {
    this.signselection = value.value;
  }
  linkTerms() {
    this.dialog.open(QuoteMngquoteBuyProtectaTermsComponent);
  }



  async fnConclude(){

    let quoteid = sessionStorage.getItem('quotid') || '';

    this.concludSubsLife.quoteID=quoteid;
    this.concludSubsLife.cutomerEmailId= this.customerResp.customerdetails.emailId;
    this.concludSubsLife.productCode=Number(sessionStorage.getItem('prodtcode') || '');
    this.quoteDetailsResp=this.quoteservice.getQuoteDetails();

    if (this.signselection == '1') {
      const data = this.signaturePad.toDataURL('image/jpeg', 0.5);
      this.concludSubsLife.buypolicyDocuments.sign = data;

    }

    else {
      this.concludSubsLife.buypolicyDocuments.sign =this.idfile.content;

    }
    this.customerResp=JSON.parse(sessionStorage.getItem('buyprotecta')||'');
    console.log("custresp",this.customerResp);
    this.getPolicyContractnoLifeReq = JSON.parse(this.quotebuyService.g_fnGetprotectabuyreq());
    this.viewprotectaQuoteResp=this.quoteservice.getProtectaQuoteDetails();
    console.log("viewquoteresp",this.viewprotectaQuoteResp);

    // if (this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectarespReqObj..haveExistingpolicy) {
    //   this.concludSubsLife.lifeSubscriptionRequestObj.monthlyContribution = this.viewprotectaQuoteResp.lifeQuoteCalcObj.newContr
    // }

    // else {
    //   this.concludSubsLife.lifeSubscriptionRequestObj.monthlyContribution = this.viewprotectaQuoteResp.lifeQuoteCalcObj.curntContr
    // }

    this.concludSubsLife.buypolicyDocuments.files=this.getPolicyContractnoLifeReq.buypolicyDocuments.files;
    this.concludSubsLife.lifeSubscriptionRequestObj.representativeAgentCode=this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.representativeAgentCode
    this.concludSubsLife.lifeSubscriptionRequestObj.periodicity=this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.periodicity;
    // this.concludSubsLife.lifeSubscriptionRequestObj.annualDeathPremium=this.viewprotectaQuoteResp.;
    this.quoteDetailsResp.quoteDetails.forEach(element=>{
      if(Number(quoteid)==element.quoteID){
        this.concludSubsLife.lifeSubscriptionRequestObj.guaranteedCapital=Number(element.guaranteedCapital);
      }
    })

    this.concludSubsLife.docTypeName=JSON.parse(sessionStorage.getItem('iddoc')|| '');

    // this.concludSubsLife.lifeSubscriptionRequestObj.durationOfContribution=this.viewprotectaQuoteResp.lifeQuoteCalcObj.remainingYears;
    this.concludSubsLife.lifeSubscriptionRequestObj.retirementAge=this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.age_ret;
    this.concludSubsLife.lifeSubscriptionRequestObj.subscriberEmail = this.customerResp.customerdetails.emailId;
    this.concludSubsLife.lifeSubscriptionRequestObj.planCode = Number(this.viewprotectaQuoteResp.plancode);
    this.concludSubsLife.lifeSubscriptionRequestObj.insureds=this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds;
    this.concludSubsLife.lifeSubscriptionRequestObj.beneficiaries=this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.beneficiaries;

    this.concludSubsLife.totalAmount= this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle

    console.log("req",JSON.stringify(this.concludSubsLife));

    (await (this.quoteservice.ConcludeLifeSubscription(this.concludSubsLife))).subscribe(data=>{

      this.dialog.open(QuoteMngquoteLifeconcludepopupComponent);
       },
     error => {
       this.showTopCenter('warn', 'Avertissement', 'Serveur non disponible');
     }
   );


 }
 showTopCenter(severity: string = 'info', summary: string, detail: string) {
   this.messageService.add({ key: 'tc', severity: severity, summary: summary, detail: detail });
 }
}
