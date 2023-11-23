import {
  NgSignaturePadOptions,
  SignaturePadComponent,
} from '@almothafar/angular-signature-pad';
import { CurrencyPipe } from '@angular/common';
import {
  Component,
  EventEmitter,
  forwardRef,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {  FormGroup,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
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
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';
import { UserModule } from '&app/@shares';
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
  @Input() quoteApaSteperForms:FormGroup

  @Output() EditEvent = new EventEmitter<number>();
  @Output() AcceptEvent = new EventEmitter<boolean>();
  @ViewChild('signature')

  public signaturePad: SignaturePadComponent;
  public signaturePadOptions: NgSignaturePadOptions = {
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };

  public _signature: any = null;

  public propagateChange: Function;
  signselection: string = '1';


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

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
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
    if (checkaccept === true && (this.sign === true || this.upload === true)) {
      this.AcceptEvent.emit(true);
    } else if (
      checkaccept === false &&
      (this.sign === false || this.upload === false)
    ) {
      this.AcceptEvent.emit(false);
    }
  }

  handleSumaryDetails() {
    const data = this.signaturePad.toDataURL('image/jpeg', 0.5);
    if (this.signselection === '1') {
      this.apinamerq.inputAPA.sign = data;
      this.quoteApaSteperForms.get('buySummaryForms')?.patchValue({
        sign:data
      })

    }

    else {
      this.apinamerq.inputAPA.sign = this.idfile.content;
      this.quoteApaSteperForms.get('buySummaryForms')?.patchValue({
        sign:this.idfile.content
      })
    }
    this.apinamerq = JSON.parse(sessionStorage.getItem('apabuyreq') || '');

    sessionStorage.setItem('apabuyreq', JSON.stringify(this.apinamerq));
  }

}
