import { CommonService } from '&app/agent-modules/commonutilservices/common.service';
import {
  PonctualLifePolicyDtls,
  PunctualSrchDtlsResp,
} from '&app/agent-modules/models/PunctualpayDS';
import { Files } from '&app/agent-modules/models/subscriptionDS';
import { InfoserviceServiceService } from '&app/agent-modules/services/infoservice-service.service';
import { PunctualpayServiceService } from '&app/agent-modules/services/punctualpay-service.service';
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
import { FormBuilder, FormControl, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { PunctalpaySummaryValidationComponent } from '../punctalpay-summary-validation/punctalpay-summary-validation.component';

@Component({
  selector: 'app-puntualpay-summary',
  templateUrl: './puntualpay-summary.component.html',
  styleUrls: ['./puntualpay-summary.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PuntualpaySummaryComponent),
      multi: true,
    },
  ],
})
export class PuntualpaySummaryComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @ViewChild('signature')
  public signaturePad: SignaturePadComponent;
  public signaturePadOptions: NgSignaturePadOptions = {
    // passed through to szimek/signature_pad constructor
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };

  public _signature: any = null;
  signselection: string = '1';
  public propagateChange: Function;

  filesign: Files[] = [
    {
      content: '',
      doctype: 0,
      name: '',
    },
  ];

  hideRequired: boolean = true;
  sign: boolean = false;
  contribution: boolean = true;
  contributionvalue: string;
  missingcontbn: any;
  noconbn: boolean = true;
  missgcontbn: string;
  miss: any;
  checkflag: boolean;
  regularamount: number;

  data: PonctualLifePolicyDtls = {
    bankName: '',
    cir: '',
    contractNumber: '',
    countOfContribution: 0,
    firstname: '',
    funeralPremium: 0,
    guaranteedCapital: 0,
    isBankSouscriptionContract: false,
    isMissingContribution: null,
    lastDateUpdatedCir: '',
    lastname: '',
    missingContributionNumber: 0,
    monthlyContribution: 0,
    periodicity: 0,
    productName: '',
    productType: 0,
    subscriberNumber: 0,
    subscriptionDate: '',
  };
  punctualSrchDtlsResp: PunctualSrchDtlsResp = {
    status: false,
    message: '',
    error: '',
    data: this.data,
  };

  fgSummary = this.formBuilder.group({
    numNoContribution: new FormControl(),
    numMonthContribution: new FormControl(),
    numRegularContribution: new FormControl(),
    numNoMissContribution: new FormControl(),
    numMonthContribution2: new FormControl(),
    numRegularContribution2: new FormControl(),
    numExceptnContribution: new FormControl(),
  });

  constructor(
    private formBuilder: FormBuilder,
    private commonService: CommonService,
    private currencypipe: CurrencyPipe,
    private dialog: MatDialog,
    private service: InfoserviceServiceService,
    private punctualservice: PunctualpayServiceService
  ) {}

  ngOnInit(): void {
    this.punctualSrchDtlsResp = this.punctualservice.getPunctualPayResponse();
  }

  async onView() {
    setTimeout(async () => {
      this.contributionvalue = this.service.fn_gGetContribution();
      let nocontbn: number;
      nocontbn = this.service.fn_gGetNoContribution();
      this.fgSummary.patchValue({
        numNoContribution: nocontbn,
        numMonthContribution:
          this.punctualSrchDtlsResp?.data?.monthlyContribution,
        numRegularContribution:
          nocontbn * this.punctualSrchDtlsResp?.data?.monthlyContribution,
      });

      if (this.contributionvalue == '1') {
        this.contribution = true;
        this.fgSummary.patchValue({
          numNoContribution: nocontbn,
          numMonthContribution:
            this.punctualSrchDtlsResp?.data?.monthlyContribution,
          numRegularContribution:
            nocontbn * this.punctualSrchDtlsResp?.data?.monthlyContribution,
        });
      } else if (this.contributionvalue == '2') {
        this.contribution = false;

        if (this.punctualSrchDtlsResp?.data?.missingContributionNumber == 0) {
          this.noconbn = false;
        } else {
        }

        this.missingcontbn =
          this.punctualSrchDtlsResp?.data?.missingContributionNumber *
          this.punctualSrchDtlsResp?.data?.monthlyContribution;

        this.miss = this.currencypipe.transform(
          this.missingcontbn.toString().replace(/\D/g, '').replace(/^ +/, ''),
          'CAD',
          '',
          '1.0-0',
          'fr'
        );

        let amount: string;
        amount = this.service.fn_gGetConfirmAmount();

        this.regularamount = this.commonService.currencyToNumber(amount);
        if (this.regularamount >= this.missingcontbn) {
  
         const expnamount:number = this.regularamount - this.missingcontbn;

         const expnamountToString = this.currencypipe.transform(
            expnamount.toString().replace(/\D/g, '').replace(/^ +/, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          );

          this.fgSummary.patchValue({
            numRegularContribution2: this.miss,
            numExceptnContribution: expnamountToString,
          });
        } else if (this.regularamount < this.missingcontbn) {
          this.noconbn = false;

          this.fgSummary.patchValue({
            numRegularContribution2: amount,
          });
        }
        this.fgSummary.patchValue({
          numNoMissContribution:
            this.punctualSrchDtlsResp?.data?.missingContributionNumber,
          numMonthContribution2: this.currencypipe.transform(
            this.punctualSrchDtlsResp?.data?.monthlyContribution
              .toString()
              .replace(/\D/g, '')
              .replace(/^ +/, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        });
      }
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

  public registerOnTouched(): void {}

  public ngAfterViewInit(): void {}

  public drawBegin(): void {}

  public drawComplete(): void {}

  public clear(): void {
    this.signature = '';
  }

  signPadDraw(sign: any) {
    this.sign = true;
    if (this.sign == true && this.noconbn == false)
      this.inputChanged.emit(true);
  }
  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
  }

  chkaccept(checkaccept: boolean) {
    this.checkflag = checkaccept;
    if (this.checkflag == true) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }
  }

  linkTerms() {
    let dialogRef = this.dialog.open(PunctalpaySummaryValidationComponent);
  }

  fnSummary() {
    const data = this.signaturePad.toDataURL('image/jpeg', 0.5);
    let tempfile: Files = {
      content: '',
      doctype: 0,
      name: '',
    };
    tempfile.content = data;
    tempfile.name = 'Signature';
    tempfile.doctype = 4;
    this.filesign = [];
    this.filesign.push(tempfile);
  }
}
