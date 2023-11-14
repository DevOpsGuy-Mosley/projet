import {
  NgSignaturePadOptions,
  SignaturePadComponent,
} from '@almothafar/angular-signature-pad';
import { CurrencyPipe } from '@angular/common';
import {
  Component,
  EventEmitter,
  forwardRef,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  NG_VALUE_ACCESSOR,
  Validators,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { QuoteMngquoteBuyApaTermsComponent } from '../quote-mngquote-buy-apa-terms/quote-mngquote-buy-apa-terms.component';
import { CustomerResp, CustomerDS } from '&app/agent-modules/models/CustomerDS';
import { DocType } from '&app/agent-modules/models/InfoServiceDS';
import { ViewapaQuoteResp } from '&app/agent-modules/models/QuotesDS';
import { Beneficiary } from '&app/agent-modules/models/commonDS';
import {
  Files,
  BuypolicyDocuments,
  ApaUnderwriter,
  Payment,
  InputApa,
  GetPolicyContractnoApaReq,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';
import { UserModule } from '&app/@shares';
import { CookieService } from 'ngx-cookie-service';
import { UserService } from '&app/@core/services/user-service';

@Component({
  selector: 'app-quote-mngquote-buy-apa-summary',
  templateUrl: './quote-mngquote-buy-apa-summary.component.html',
  styleUrls: ['./quote-mngquote-buy-apa-summary.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => QuoteMngquoteBuyApaSummaryComponent),
      multi: true,
    },
  ],
})
export class QuoteMngquoteBuyApaSummaryComponent implements OnInit {
  @Output() EditEvent = new EventEmitter<number>();
  @Output() AcceptEvent = new EventEmitter<boolean>();
  @ViewChild('signature')
  public signaturePad: SignaturePadComponent;
  public signaturePadOptions: NgSignaturePadOptions = {
    // passed through to szimek/signature_pad constructor
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };

  public _signature: any = null;

  public propagateChange: Function;
  signselection: string = '1';

  myFormBuySummary = this.formBuilder.group({
    agentFormControl: new FormControl({ value: '', disabled: true }),
    phoneFormControl: new FormControl({ value: '', disabled: true }),
    mailFormControl: new FormControl({ value: '', disabled: true }),
    genderFormControl: new FormControl({ value: '', disabled: true }),
    dobFormControl: new FormControl({ value: '', disabled: true }),
    iddocFormControl: new FormControl({ value: '', disabled: true }),
    docnoFormControl: new FormControl({ value: '', disabled: true }),
    uploaddocFormControl: new FormControl({ value: '', disabled: true }),
    actFormControl: new FormControl({ value: '', disabled: true }),
    manualworkFormControl: new FormControl({ value: '', disabled: true }),
    deathFormControl: new FormControl({ value: '', disabled: true }),
    disabilityFormControl: new FormControl({ value: '', disabled: true }),
    totcostFormControl: new FormControl({ value: '', disabled: true }),
    effdateFormControl: new FormControl({ value: '', disabled: true }),
    duedateFormControl: new FormControl({ value: '', disabled: true }),
    benfFormControl: new FormControl({ value: '', disabled: true }),
    accptFormControl: new FormControl(false, Validators.pattern('true')),
  });
  agentDtls: UserModule;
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

  customerResp: CustomerResp;
  customerDS: CustomerDS;
  signfilename: string = 'Sélectionnez le fichier';
  idfile: Files;
  artblBenificiary: Beneficiary[] = [];

  viewapaQuoteResp: ViewapaQuoteResp;
  sign: boolean = false;
  upload: boolean = false;

  constructor(
    private currencypipe: CurrencyPipe,
    private formBuilder: FormBuilder,
    private quoteservice: QuoteServiceService,
    private dialog: MatDialog,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.agentDtls = this.userService.getUserInfos()
  }

  btnEditAgntInfo() {
    this.EditEvent.emit(0);
  }
  btnEditPrsnlInfo() {
    this.EditEvent.emit(1);
  }

  btnEditbnfshrdtls() {
    this.EditEvent.emit(3);
  }
  radioSignSelection(value: any) {
    this.signselection = value.value;
  }
  signuploadChange(event: any) {
    console.log(event);
    let tempfile: Files = {
      content: '',
      doctype: 0,
      name: '',
    };
    const file = event.target.files[0];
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
    this.signfilename = tempfile.name;

    this.upload = true;

    console.log(this.idfile);
    console.log('kkk', this.upload);
  }
  getFileType(type: string) {
    if (type == 'CSV' || type == 'XLS') {
      return DocType.XLS;
    }
    if (type == 'XLSX') {
      return DocType.XLSX;
    }
    if (type == 'PDF') {
      return DocType.PDF;
    }
    if (type == 'JPG') {
      return DocType.JPG;
    }
    if (type == 'PNG') {
      return DocType.PNG;
    }
    return 0;
  }
  // && (this.sign==true || this.upload==true)

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
  }
  handleSumary() {
    const data = this.signaturePad.toDataURL('image/jpeg', 0.5);
    if (this.signselection == '1') {
      this.apinamerq.inputAPA.sign = data;
    } else {
      this.apinamerq.inputAPA.sign = this.idfile.content;
    }
    this.apinamerq = JSON.parse(sessionStorage.getItem('apabuyreq') || '');

    sessionStorage.setItem('apabuyreq', JSON.stringify(this.apinamerq));
  }

  onsteppernext() {
    if (sessionStorage.getItem('setornot') == 'true') {
      this.artblBenificiary = JSON.parse(
        sessionStorage.getItem('arbenificiary') || ''
      );
    }
   
    if (sessionStorage.getItem('buyapa') != null) {
      this.customerResp = JSON.parse(sessionStorage.getItem('buyapa') || '');
    }

    this.viewapaQuoteResp = this.quoteservice.getApaQuoteDetails();

    let manualwork: string = '';

    if (
      this.viewapaQuoteResp.apaquoteValuesObj.apaQuoteCalcReqObj.inputsAPAObj
        .manualWork == false
    ) {
      manualwork = 'No';
    }
    if (
      this.viewapaQuoteResp.apaquoteValuesObj.apaQuoteCalcReqObj.inputsAPAObj
        .manualWork == true
    ) {
      manualwork = 'Yes';
    }
    let gender: string;
    gender = sessionStorage.getItem('gender') || '';

    if (
      this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathCapital
    ) {
      this.myFormBuySummary.patchValue(
        {
          deathFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathCapital
              .toString()
              .replace(/\D/g, '')
              .replace(/^ +/, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );
    }

    if (
      this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj
        .disabilityCapital
    ) {
      this.myFormBuySummary.patchValue(
        {
          disabilityFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.disabilityCapital
              .toString()
              .replace(/\D/g, '')
              .replace(/^ +/, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );
    }

    if (
      this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathPremium
    ) {
      this.myFormBuySummary.patchValue(
        {
          totcostFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathPremium
              .toString()
              .replace(/\D/g, '')
              .replace(/^ +/, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );
    }

    this.myFormBuySummary.patchValue({
      // agentFormControl: this.agentDtls.codedp,
      phoneFormControl: this.customerResp?.customerdetails.phoneNumber,
      mailFormControl: this.customerResp?.customerdetails.emailId,
      genderFormControl: gender,
      dobFormControl: sessionStorage.getItem('dob') || '',
      iddocFormControl: sessionStorage.getItem('iddoc') || '',
      docnoFormControl: sessionStorage.getItem('docno') || '',
      uploaddocFormControl: sessionStorage.getItem('uploaddoc') || '',
      benfFormControl: sessionStorage.getItem('benef'),
      // totcostFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathPremium,
      actFormControl:
        this.viewapaQuoteResp.apaquoteValuesObj.apaQuoteCalcReqObj.inputsAPAObj
          .mainActivity,
      manualworkFormControl: manualwork,
      // deathFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathCapital,
      // disabilityFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.disabilityCapital,
      effdateFormControl:
        this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj
          .effectiveDate,
      duedateFormControl:
        this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.endDate,
    });
  }

  get signature(): any {
    return this._signature;
  }

  set signature(value: any) {
    this._signature = value;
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

  public drawBegin(): void {}

  public drawComplete(): void {}

  public clear(): void {
    this.signature = '';
  }

  signPadDraw(sign: any) {
    this.sign = true;
  }
  linkTerms() {
    let dialogRef = this.dialog.open(QuoteMngquoteBuyApaTermsComponent);
  }
  chkaccept(checkaccept: boolean) {
    if (checkaccept == true && (this.sign == true || this.upload == true)) {
      this.AcceptEvent.emit(true);
    } else if (
      checkaccept == false &&
      (this.sign == false || this.upload == false)
    ) {
      this.AcceptEvent.emit(false);
    }
  }

  btnSumaryDtls() {
    const data = this.signaturePad.toDataURL('image/jpeg', 0.5);
    if (this.signselection == '1') {
      this.apinamerq.inputAPA.sign = data;

    }
    else {
      this.apinamerq.inputAPA.sign = this.idfile.content;

    }
    this.apinamerq = JSON.parse(sessionStorage.getItem('apabuyreq') || '');

    sessionStorage.setItem('apabuyreq', JSON.stringify(this.apinamerq));
  }

}
