import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from '&app/agent-modules/models/CustomerDS';
import { DocType } from '&app/agent-modules/models/InfoServiceDS';
import {
  Files,
  BuypolicyDocuments,
  ApaUnderwriter,
  Payment,
  InputApa,
  GetPolicyContractnoApaReq,
} from '&app/agent-modules/models/subscriptionDS';
import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-quote-mngquote-buy-apa-prsnlinfo',
  templateUrl: './quote-mngquote-buy-apa-prsnlinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-apa-prsnlinfo.component.scss'],
  providers: [DatePipe],
})
export class QuoteMngquoteBuyApaPrsnlinfoComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input() quoteApaSteperForms: FormGroup;

  customerReq: CustomerReq = {
    customerId: 0,
  };
  customerResp: CustomerResp;
  customerDS: CustomerDS;

  hideRequired: boolean = true;
  idfile: Files;
  iddocfilename: string = 'Sélectionnez le fichier';
  file: Files[] = [
    {
      content: '',
      doctype: 0,
      name: '',
    },
  ];

  buypolicyDocuments: BuypolicyDocuments = {
    files: this.file,
    sign: '',
  };
  apaUnderwriter: ApaUnderwriter = {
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
    ageSouscripteur: '',
  };
  payment: Payment = {
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: '',
  };
  inputApa: InputApa = {
    email: '',
    payment: this.payment,
    apaUnderwriter: this.apaUnderwriter,
    sign: '',
    typeBeneficiaire: '',
    beneficiaries: [],
    codeAgent: '',
  };

  apinamerq: GetPolicyContractnoApaReq = {
    customerEmail: '',
    productCode: '',
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputAPA: this.inputApa,
    quoteid: '',
  };

  maxDate: Date;
  customerdob: string = '';
  customdob: any;
  dobcustomer: boolean = false;

  constructor( private datepipe: DatePipe) {}

  ngOnInit() {
    this.maxDate = new Date();
    this.maxDate.setFullYear(this.maxDate.getFullYear() - 18);
    
    if(sessionStorage.getItem('buyapa')){
      this.customerResp = JSON.parse(sessionStorage.getItem('buyapa') || '');
    }

    this.customerdob = this.customerResp?.customerdetails.dob;
    this.customdob = this.datepipe.transform(this.customerdob, 'dd-MM-yyyy')
 
    if (this.customerdob !== '') {
      this.dobcustomer = true;
      this.quoteApaSteperForms.get('personalInfoForms')?.patchValue({
        dobFormControl: this.customdob,
      });
    }

    this.quoteApaSteperForms.get('personalInfoForms')?.patchValue({
      phoneFormControl: this.customerResp?.customerdetails.phoneNumber,
      mailFormControl: this.customerResp?.customerdetails.emailId,
    });
  }

  onChange(event: any) {
    let tempfile: Files = {
      content: '',
      doctype: 0,
      name: '',
    };

    const file = event?.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (reader.result != null) {
        tempfile.content = reader.result.toString() || '';
      }
    };

    tempfile.doctype =
      this.getFileType(
        event.target.files[0].name.split('.').pop().toUpperCase()
      ) || 0;
    tempfile.name = event.target.files[0].name;
    this.idfile = tempfile;
    this.iddocfilename = tempfile.name;
    this.quoteApaSteperForms.get('personalInfoForms')?.patchValue({
      uploaddoc: this.idfile ,
    });
  }

  getFileType(type: string): DocType {
    const fileTypeMap: { [key: string]: DocType } = {
      'CSV': DocType.XLS,
      'XLS': DocType.XLS,
      'XLSX': DocType.XLSX,
      'PDF': DocType.PDF,
      'JPG': DocType.JPG,
      'PNG': DocType.PNG,
    };
  
    return fileTypeMap[type] || 0;
  }

  handleSubmitPersonalInfos() {
    this.apinamerq = JSON.parse(sessionStorage.getItem('apabuyreq') || '');
    this.apinamerq.buypolicyDocuments.files = [];
    this.apinamerq.buypolicyDocuments.files.push(this.idfile);
   
    this.quoteApaSteperForms.get('personalInfoForms')?.patchValue({
      uploaddoc: this.idfile ,
    });
   

    // sessionStorage.setItem('apabuyreq', JSON.stringify(this.apinamerq));
  }
}
