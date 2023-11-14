import { CustomerReq, CustomerResp, CustomerDS } from '&app/agent-modules/models/CustomerDS';
import { DocType } from '&app/agent-modules/models/InfoServiceDS';
import { Files, BuypolicyDocuments, ApaUnderwriter, Payment, InputApa, GetPolicyContractnoApaReq } from '&app/agent-modules/models/subscriptionDS';
import { DatePipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';


@Component({
  selector: 'app-quote-mngquote-buy-apa-prsnlinfo',
  templateUrl: './quote-mngquote-buy-apa-prsnlinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-apa-prsnlinfo.component.scss'],
  providers: [DatePipe]
})
export class QuoteMngquoteBuyApaPrsnlinfoComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

  customerReq:CustomerReq={
    customerId: 0
  }
  customerResp:CustomerResp;
  customerDS:CustomerDS;

  hideRequired: boolean = true;
  idfile:Files;
  iddocfilename:string="Sélectionnez le fichier";
  file:Files[]=[{
    content: '',
    doctype: 0,
    name: ''
  }]

  buypolicyDocuments:BuypolicyDocuments={
    files: this.file,
    sign: ''
  }
  apaUnderwriter:ApaUnderwriter={
    categorySP: '',
    classSP: '',
    deathCapital: 0,
    disabilityCapital: 0,
    medicalFees: 0,
    deathPremium: 0,
    permanentDisabilityPremium: 0,
    medicalExpensesPremium: 0,
    annualPremium: 0,
    accessoryCompany: 0,
    tax: 0,
    premiumPaid: 0,
    effectiveDate: '',
    endDate: '',
    cotationNumber: '',
    ageSouscripteur: ''
  }
  payment:Payment={
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: ''
  }
  inputApa:InputApa={
    email: '',
    payment: this.payment,
    apaUnderwriter: this.apaUnderwriter,
    sign: '',
    typeBeneficiaire: '',
    beneficiaries: [],
    codeAgent: ''
  }

  apinamerq:GetPolicyContractnoApaReq={
    customerEmail: '',
    productCode: '',
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputAPA: this.inputApa,
    quoteid: ''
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

  maxDate:Date;
  customerdob:string='';
customdob:any;
  dobcustomer:boolean=false;

  myFormBuyPrsnlInfo=this.formBuilder.group({
    phoneFormControl: new FormControl (''),
    mailFormControl: new FormControl (''),
    genderFormControl: new FormControl (''),
    dobFormControl: new FormControl (''),
    iddocFormControl: new FormControl (''),
    docnoFormControl: new FormControl (''),
  });

  constructor(private formBuilder: FormBuilder,private datepipe:DatePipe) { }

  ngOnInit(): void {

    this.maxDate = new Date();
    this.maxDate.setFullYear(this.maxDate.getFullYear() - 18);

    this.customerResp = JSON.parse(sessionStorage.getItem('buyapa') || '');
    console.log("hi",this.customerResp);

    this.customerdob=this.customerResp?.customerdetails.dob
    this.customdob=this.datepipe.transform(this.customerdob, 'dd-MM-yyyy'),

    console.log("haii",this.customdob);
    if(this.customerdob!=''){
      this.dobcustomer=true;
    this.myFormBuyPrsnlInfo.patchValue({

      dobFormControl:this.customdob,

    })
    }


    this.myFormBuyPrsnlInfo.patchValue({

      phoneFormControl: this.customerResp?.customerdetails.phoneNumber,
      mailFormControl: this.customerResp?.customerdetails.emailId,
      // dobFormControl: this.customerResp?.customerdetails.dob,





  })

}




  onChange(event:any) {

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
    this.iddocfilename=tempfile.name;
    console.log(this.idfile);
}
getFileType(type:string){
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

btnPsnlInfo(){
  this.apinamerq=JSON.parse( sessionStorage.getItem('apabuyreq')||'');
this.apinamerq.buypolicyDocuments.files=[];
this.apinamerq.buypolicyDocuments.files.push(this.idfile);
sessionStorage.setItem('gender', JSON.stringify(this.myFormBuyPrsnlInfo.value.genderFormControl));
sessionStorage.setItem('iddoc', JSON.stringify(this.myFormBuyPrsnlInfo.value.iddocFormControl));
sessionStorage.setItem('docno', JSON.stringify(this.myFormBuyPrsnlInfo.value.docnoFormControl));
sessionStorage.setItem('dob', JSON.stringify(this.myFormBuyPrsnlInfo.value.dobFormControl));
sessionStorage.setItem('uploaddoc', JSON.stringify(this.iddocfilename));

sessionStorage.setItem('apabuyreq', JSON.stringify(this.apinamerq));

}

}
