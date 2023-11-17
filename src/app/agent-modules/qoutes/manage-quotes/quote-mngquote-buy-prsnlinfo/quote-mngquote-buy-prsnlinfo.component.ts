import { ProductCode } from '&app/agent-modules/models';
import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from '&app/agent-modules/models/CustomerDS';
import { DocType } from '&app/agent-modules/models/InfoServiceDS';
import { ViewLifeQuoteResp } from '&app/agent-modules/models/QuotesDS';
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
  Insured,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TrackByFunction,
} from '@angular/core';
import { FormGroup } from '@angular/forms';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';

interface IdentityDocuments {
  label: string;
  value: string;
}
@Component({
  selector: 'app-quote-mngquote-buy-prsnlinfo',
  templateUrl: './quote-mngquote-buy-prsnlinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-prsnlinfo.component.scss'],
})
export class QuoteMngquoteBuyPrsnlinfoComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

  customerReq: CustomerReq = {
    customerId: 0,
  };
  customerResp: CustomerResp;
  customerDS: CustomerDS;

  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: '',
  };
  payment: Payment = {
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: '',
  };
  lifeSubscriptionRequest: LifeSubscriptionRequest = {
    subscriberEmail: '',
    planCode: 0,
    bankCode: '',
    bankBranchCode: '',
    accountNumber: '',
    monthlyContribution: 0,
    annualDeathPremium: 0,
    guaranteedCapital: 0,
    periodicity: '',
    durationOfContribution: 0,
    retirementAge: 0,
    insureds: [],
    beneficiaries: [],
    payment: this.payment,
    representativeAgentCode: '',
  };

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
  getPolicyContractnoLifeReq: GetPolicyContractnoLifeReq = {
    customerEmail: '',
    productCode: '',
    buypolicyDocuments: this.buypolicyDocuments,
    subscriptionProductType: 0,
    lifeSubscriptionRequest: this.lifeSubscriptionRequest,
    quoteid: '',
  };

  insureddata: Insured = {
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
    healthResponses: [],
  };

  hideRequired: boolean = true;

  idfile: Files;
  iddocfilename: string = 'Sélectionnez le fichier';

  productcode: string;
  productcodeToNumber: number;
  viewLifeQuoteResp: ViewLifeQuoteResp;

  @Input() quoteManagerSteperForms: FormGroup;

  identityDocuments: IdentityDocuments[] = [
    { label: 'ntnl_id', value: 'ID001' },
    { label: 'id_ctfct', value: 'ID002' },
    { label: 'psprt', value: 'ID004' },
    { label: 'drvng_lincs', value: 'ID003' },
    { label: 'rsdnc_prmt', value: 'ID005' },
    { label: 'rsdnc_prmt', value: 'ID006' },
    { label: 'consular_card', value: 'ID006' },
  ];

  constructor(private quotebuyService: QuoteBuyServiceService) {}

  ngOnInit() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';
    this.productcodeToNumber = Number(this.productcode);

    this.initializeForm();
  }

  initializeForm() {
    if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS &&
      sessionStorage?.getItem('buysolidas') !== null
    ) {
      this.customerResp = JSON?.parse(
        sessionStorage?.getItem('buysolidas') || ''
      );
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES &&
      sessionStorage?.getItem('buyetudes') !== null
    ) {
      this.customerResp = JSON?.parse(
        sessionStorage?.getItem('buyetudes') || ''
      );
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_RETRAITE &&
      sessionStorage?.getItem('buyretraite') !== null
    ) {
      this.customerResp = JSON?.parse(
        sessionStorage?.getItem('buyretraite') || ''
      );
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSURE_PROTECT &&
      sessionStorage?.getItem('buyprotecta') !== null
    ) {
      this.customerResp = JSON?.parse(
        sessionStorage?.getItem('buyprotecta') || ''
      );
    }

    this.quoteManagerSteperForms.get('personalInfoForms')?.setValue({
      title: this.customerResp?.customerdetails?.title ?? '',
      lastname: this.customerResp?.customerdetails?.lastName ?? '',
      firstname: this.customerResp?.customerdetails?.firstName ?? '',
      gender: '',
      iddoc: '',
      docno: '',
      uploaddoc: '',
    });
  }

  identityDocumentsTrackBy: TrackByFunction<IdentityDocuments> = (
    index,
    dentityDocuments
  ) => dentityDocuments.value;

  onChange(event: any) {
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
    this.iddocfilename = tempfile.name;

    this.quoteManagerSteperForms.get('personalInfoForms')?.patchValue({
      uploaddoc:this.idfile,
    });
  }

  getFileType(type: string) {
    if (type === 'CSV' || type === 'XLS') {
      return DocType.XLS;
    }
    if (type === 'XLSX') {
      return DocType.XLSX;
    }
    if (type === 'PDF') {
      return DocType.PDF;
    }
    if (type === 'JPG') {
      return DocType.JPG;
    }
    if (type === 'PNG') {
      return DocType.PNG;
    }
    return 0;
  }

  onSubmitPersonelInfo() {
    const formStatus = this.quoteManagerSteperForms.get('personalInfoForms')?.invalid
    console.log('formStatus', formStatus)

    console.log(
      'this.quoteManagerSteperForms value',
      this.quoteManagerSteperForms.value
    );

    this.quoteManagerSteperForms
      .get('personalInfoForms')
      ?.get('titleFormControl')
      ?.markAsTouched();
    this.quoteManagerSteperForms
      .get('personalInfoForms')
      ?.get('titleFormControl')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('personalInfoForms')
      ?.get('lastnameFormControl')
      ?.markAsTouched();
    this.quoteManagerSteperForms
      .get('personalInfoForms')
      ?.get('lastnameFormControl')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('personalInfoForms')
      ?.get('firstnameFormControl')
      ?.markAsTouched();
    this.quoteManagerSteperForms
      .get('personalInfoForms')
      ?.get('firstnameFormControl')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('personalInfoForms')
      ?.get('genderFormControl')
      ?.markAsTouched();
    this.quoteManagerSteperForms
      .get('personalInfoForms')
      ?.get('genderFormControl')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('personalInfoForms')
      ?.get('iddocFormControl')
      ?.markAsTouched();
    this.quoteManagerSteperForms
      .get('personalInfoForms')
      ?.get('iddocFormControl')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('personalInfoForms')
      ?.get('docnoFormControl')
      ?.markAsTouched();
    this.quoteManagerSteperForms
      .get('personalInfoForms')
      ?.get('docnoFormControl')
      ?.updateValueAndValidity();

    this.insureddata.title = this.quoteManagerSteperForms
      ?.get('personalInfoForms')
      ?.get('titleFormControl')?.value;

    this.insureddata.lastname = this.quoteManagerSteperForms
      ?.get('personalInfoForms')
      ?.get('lastnameFormControl')?.value;

    this.insureddata.firstname = this.quoteManagerSteperForms
      ?.get('personalInfoForms')
      ?.get('firstnameFormControl')?.value;

    this.insureddata.gender = this.quoteManagerSteperForms
      ?.get('personalInfoForms')
      ?.get('genderFormControl')?.value;

    this.insureddata.identityDocumentNumber = this.quoteManagerSteperForms
      ?.get('personalInfoForms')
      ?.get('docnoFormControl')?.value;

    this.insureddata.birthdate = this.customerResp?.customerdetails?.dob;

    if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS &&
      this.quotebuyService?.g_fnGetsolidasbuyreq() !== null
    ) {
      this.getPolicyContractnoLifeReq = JSON?.parse(
        this.quotebuyService?.g_fnGetsolidasbuyreq()
      );

      this.getPolicyContractnoLifeReq.buypolicyDocuments.files = [];
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files.push(
        this.idfile
      );

      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds.push(
        this.insureddata
      );

      sessionStorage.setItem('uploaddoc', JSON?.stringify(this.iddocfilename));

      this.quotebuyService.g_fnSetsolidasbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    }

    if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES &&
      this.quotebuyService.g_fnGetetudessbuyreq() !== null
    ) {
      console.log(' this.quotebuyService.g_fnGetetudessbuyreq()', this.quotebuyService.g_fnGetetudessbuyreq())
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetetudessbuyreq()
      );
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files = [];
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files.push(
        this.idfile
      );

      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds.push(
        this.insureddata
      );

      sessionStorage.setItem('uploaddoc', JSON?.stringify(this.iddocfilename));

      this.quotebuyService.g_fnSetetudessbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_RETRAITE &&
      this.quotebuyService.g_fnGetretraitebuyreq() !== null
    ) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetretraitebuyreq()
      );

      this.getPolicyContractnoLifeReq.buypolicyDocuments.files = [];
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files.push(
        this.idfile
      );

      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds.push(
        this.insureddata
      );

      sessionStorage.setItem('uploaddoc', JSON?.stringify(this.iddocfilename));

      this.quotebuyService.g_fnSetretraitebuyreq(
        JSON?.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSURE_PROTECT &&
      this.quotebuyService?.g_fnGetprotectabuyreq() !== null
    ) {
      this.getPolicyContractnoLifeReq = JSON?.parse(
        this.quotebuyService?.g_fnGetprotectabuyreq()
      );

      this.getPolicyContractnoLifeReq.buypolicyDocuments.files = [];
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files.push(
        this.idfile
      );
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds.push(
        this.insureddata
      );

      sessionStorage.setItem('uploaddoc', JSON?.stringify(this.iddocfilename));
      if (JSON.stringify(this.getPolicyContractnoLifeReq)) {
        this.quotebuyService.g_fnSetprotectabuyreq(
          JSON.stringify(this.getPolicyContractnoLifeReq)
        );
      }
    }
  }
}
