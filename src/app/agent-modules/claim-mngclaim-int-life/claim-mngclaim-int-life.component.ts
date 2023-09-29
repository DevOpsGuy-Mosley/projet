import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ProfilePolicyResp } from '../models/AgentPoliciesDS';
import {
  BasicClaimInfo,
  ClaimPaymentChoices,
  ClaimPaymentDetels,
  DeathandIADClaimInfo,
  DMWAllProductsDetails,
  DMWAllProductsDetailsResp,
  DocType,
  Files,
  PartialBuyBackDetails,
  SubmitClaimInfo,
  SubmitClaimInfoResp,
} from '../models/InfoServiceDS';
import { AgentpoliciesServiceService } from '../services/agentpolicies-service.service';
import { InfoserviceServiceService } from '../services/infoservice-service.service';
import { ProductdetailsServiceService } from '../services/productdetails-service.service';

@Component({
  selector: 'app-claim-mngclaim-int-life',
  templateUrl: './claim-mngclaim-int-life.component.html',
  styleUrls: ['./claim-mngclaim-int-life.component.scss'],
  providers: [MessageService],
})
export class ClaimMngclaimIntLifeComponent implements OnInit {
  basicClaimInfo: BasicClaimInfo = {
    firstName: '',
    lastName: '',
    reasonforClaim: '',
    agency: '',
    dateIAD: '',
    bankAccountNumber: '',
    partialBuybackAmount: 0,
  };
  deathandIADClaimInfo: DeathandIADClaimInfo = {
    firstName: '',
    lastName: '',
    beneficiaryFirstName: '',
    beneficiaryLastName: '',
    linkwithInsured: '',
    beneficiaryTelephone: '',
    beneficiaryEmailId: '',
    contractName: '',
    numberofContract: '',
    dateofDeath: '',
  };
  partialBuyBackDetails: PartialBuyBackDetails = {
    pledge: false,
    reasonOfReq: '',
  };
  claimPaymentDetels: ClaimPaymentDetels = {
    mobileNumber: '',
    bankname: '',
    agency: '',
    bankAcctNumber: '',
    claimPaymentChoices: 0,
  };

  // file:Files[]=[{
  //   content: '',
  //   doctype: 0,
  //   name: ''
  // }]
  file: Files[] = [
    {
      content: '',
      doctype: 0,
      name: '',
    },
  ];
  submitClaimInfo: SubmitClaimInfo = {
    customerID: 0,
    customerEmailID: '',
    customerComments: '',
    policyNo: '',
    policyProductName: '',
    relationType: 0,
    claimType: 1,
    productName: 0,
    sLACategory: 0,
    files: this.file,
    basicClaimInfo: this.basicClaimInfo,
    deathandIADClaimInfo: this.deathandIADClaimInfo,
    partialBuyBackDetails: this.partialBuyBackDetails,
    claimPaymentDetels: this.claimPaymentDetels,
  };

  submitClaimInfoResp: SubmitClaimInfoResp;
  profilePolicyResp: ProfilePolicyResp;

  iddoc: string = 'Sélectionnez le fichier';
  membershiploss: string = 'Sélectionnez le fichier';
  closure: string = 'Sélectionnez le fichier';
  loss: string = 'Sélectionnez le fichier';
  bankdtls: boolean = true;
  bankdtlsbnk: boolean = true;
  categorysla: string;
  pdtname: string;
  pdtcode: string;

  partlbuy: boolean = true;
  iddocfile: Files;
  membershiplossfile: Files;
  closurefile: Files;
  lossfile: Files;

  hideRequired: boolean = true;
  onbank: string = '1';
  claimtypeselection: string;
  ngSelect = 'Total redemption';
  pledge: string;

  myFormManageClaimInit = this.formBuilder.group({
    lastnameFormControl: new FormControl(''),
    firstnameFormControl: new FormControl(''),
    claimtypeFormControl: new FormControl(''),
    reasonFormControl: new FormControl(''),
    phoneFormControl: new FormControl(''),
    savngFormControl: new FormControl(''),
    pledgeFormControl: new FormControl(''),
    redemptnFormControl: new FormControl(''),
    bankFormControl: new FormControl(''),
    agencyFormControl: new FormControl(''),
    acctnnoFormControl: new FormControl(''),
    iddocFormControl: new FormControl(''),
    memFormControl: new FormControl(''),
    closureFormControl: new FormControl(''),
    lossFormControl: new FormControl(''),
    radPaymentChoice: new FormControl(''),
  });
  dMWAllProductsDetails: DMWAllProductsDetails;
  constructor(
    private formBuilder: FormBuilder,
    private infoservice: InfoserviceServiceService,
    private messageService: MessageService,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private productdetailsServiceService: ProductdetailsServiceService
  ) {}

  async ngOnInit(): Promise<void> {
    this.dMWAllProductsDetails = JSON.parse(
      sessionStorage.getItem('bankddndtls') || ''
    );

    this.profilePolicyResp =
      this.agentpoliciesservice.getCustomerPolicyDetails();
    if (this.profilePolicyResp.lifePolicies.bank == null) {
      this.bankdtls = true;
    } else if (this.profilePolicyResp.lifePolicies.bank != null) {
      this.bankdtls = false;
    }
    if (
      this.profilePolicyResp.lifePolicies.pledgeFlag == true &&
      this.profilePolicyResp.lifePolicies.payBackFlag == true
    ) {
      this.partlbuy = true;
    } else {
      this.partlbuy = false;
    }

    this.myFormManageClaimInit
      .get('lastnameFormControl')
      ?.setValidators([Validators.required]);
    this.myFormManageClaimInit
      .get('firstnameFormControl')
      ?.setValidators([Validators.required]);
    this.myFormManageClaimInit
      .get('claimtypeFormControl')
      ?.setValidators([Validators.required]);
    this.myFormManageClaimInit
      .get('reasonFormControl')
      ?.setValidators([Validators.required]);
    this.myFormManageClaimInit
      .get('bankFormControl')
      ?.setValidators([Validators.required]);
    this.myFormManageClaimInit
      .get('agencyFormControl')
      ?.setValidators([Validators.required]);
    this.myFormManageClaimInit
      .get('acctnnoFormControl')
      ?.setValidators([Validators.required]);
    this.myFormManageClaimInit
      .get('iddocFormControl')
      ?.setValidators([Validators.required]);
    this.myFormManageClaimInit
      .get('memFormControl')
      ?.setValidators([Validators.required]);
    this.myFormManageClaimInit
      .get('closureFormControl')
      ?.setValidators([Validators.required]);
    this.myFormManageClaimInit.updateValueAndValidity();

    this.myFormManageClaimInit.patchValue({
      firstnameFormControl: sessionStorage.getItem('fstnam') || '',
      lastnameFormControl: sessionStorage.getItem('lstnam') || '',
    });
  }

  onChangeIDDoc(event: any) {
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
    this.iddocfile = tempfile;
    this.iddoc = tempfile.name;
  }

  onChangeMemLoss(event: any) {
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
    this.membershiplossfile = tempfile;
    this.membershiploss = tempfile.name;
  }

  onChangeAccClos(event: any) {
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
    this.closurefile = tempfile;
    this.closure = tempfile.name;
  }
  onChangeIad(event: any) {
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
    this.lossfile = tempfile;
    this.loss = tempfile.name;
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

  onPledge(value: any) {
    this.pledge = value;
  }
  onPayment(value: any) {
    this.onbank = value.value;
    if (this.onbank == '1') {
      this.myFormManageClaimInit
        .get('bankFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('bankFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('agencyFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('agencyFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('acctnnoFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('acctnnoFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('phoneFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('phoneFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit.updateValueAndValidity();
    } else if (this.onbank == '2' || this.onbank == '3') {
      this.myFormManageClaimInit
        .get('bankFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('bankFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('agencyFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('agencyFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('acctnnoFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('acctnnoFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('phoneFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('phoneFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit.updateValueAndValidity();
    } else if (this.onbank == '4') {
      this.myFormManageClaimInit
        .get('phoneFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('phoneFormControl')
        ?.updateValueAndValidity();
      this.myFormManageClaimInit
        .get('bankFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('bankFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('agencyFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('agencyFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('acctnnoFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('acctnnoFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit.updateValueAndValidity();
    }
  }

  onClaimInfo() {}

  onClaimTypeChange(value: string) {
    this.claimtypeselection = value;
    if (this.claimtypeselection == 'Total redemption') {
      this.myFormManageClaimInit
        .get('lastnameFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('lastnameFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('firstnameFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('firstnameFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('reasonFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('reasonFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('iddocFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('iddocFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('memFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('memFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('closureFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('closureFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('savngFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('savngFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('pledgeFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('pledgeFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('redemptnFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('redemptnFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('lossFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('lossFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit.updateValueAndValidity();
    } else if (
      this.claimtypeselection == 'IAD (Absolute and Definitive Disability)'
    ) {
      this.myFormManageClaimInit
        .get('lastnameFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('lastnameFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('firstnameFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('firstnameFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('reasonFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('reasonFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('lossFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('lossFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('savngFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('savngFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('pledgeFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('pledgeFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('redemptnFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('redemptnFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('iddocFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('iddocFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('memFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('memFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('closureFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('closureFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit.updateValueAndValidity();
    } else if (this.claimtypeselection == 'Partial Buyback') {
      this.myFormManageClaimInit
        .get('lastnameFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('lastnameFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('firstnameFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('firstnameFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('reasonFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('reasonFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('savngFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('savngFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('pledgeFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('pledgeFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('memFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('memFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('redemptnFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('redemptnFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('iddocFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('iddocFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('lossFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('lossFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('closureFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('closureFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit.updateValueAndValidity();
    } else if (this.claimtypeselection == 'Retirement or End of contract') {
      this.myFormManageClaimInit
        .get('lastnameFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('lastnameFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('firstnameFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('firstnameFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('reasonFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('reasonFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('iddocFormControl')
        ?.setValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('iddocFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('savngFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('savngFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('pledgeFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('pledgeFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('redemptnFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('redemptnFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('lossFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('lossFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('closureFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('closureFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit
        .get('memFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormManageClaimInit
        .get('memFormControl')
        ?.updateValueAndValidity();

      this.myFormManageClaimInit.updateValueAndValidity();
    }
  }
  showTopCenter(severity: string = 'info', summary: string, detail: string) {
    this.messageService.add({
      key: 'tc',
      severity: 'success',
      summary: summary,
      detail: detail,
      life: 3000,
    });
  }
  clear() {
    this.messageService.clear();
  }

  async onSubmit() {
    this.pdtname = sessionStorage.getItem('pdt') || '';
    this.pdtcode = sessionStorage.getItem('codepdt') || '';

    if (this.pdtcode == '12') {
      this.submitClaimInfo.productName = 0;
      this.submitClaimInfo.policyProductName = 'AVENIR RETRAITE';
    } else if (this.pdtname == 'AZ Assur Solidas') {
      this.submitClaimInfo.productName = 1;
      this.submitClaimInfo.policyProductName = 'AZ Assur Solidas';
    } else if (this.pdtname == 'AZ Assur Etudes') {
      this.submitClaimInfo.productName = 2;
      this.submitClaimInfo.policyProductName = 'AZ Assur Etudes';
    }

    this.categorysla = sessionStorage.getItem('pdtlbl') || '';
    if (this.myFormManageClaimInit.valid) {
      if (this.categorysla == 'SAVING') {
        this.submitClaimInfo.sLACategory = 6;
      } else if (this.categorysla == 'FUNERAL' || this.categorysla == 'DEATH') {
        this.submitClaimInfo.sLACategory = 3;
      }
    }
  
    if (this.myFormManageClaimInit.value.radPaymentChoice == '1') {
      this.submitClaimInfo.claimPaymentDetels.claimPaymentChoices =
        ClaimPaymentChoices.BankTrnsfer;
    } else if (this.myFormManageClaimInit.value.radPaymentChoice == '2') {
      this.submitClaimInfo.claimPaymentDetels.claimPaymentChoices =
        ClaimPaymentChoices.CrossedCheck;
    } else if (this.myFormManageClaimInit.value.radPaymentChoice == '3') {
      this.submitClaimInfo.claimPaymentDetels.claimPaymentChoices =
        ClaimPaymentChoices.Checknotcrossed;
    } else if (this.myFormManageClaimInit.value.radPaymentChoice == '4') {
      this.submitClaimInfo.claimPaymentDetels.claimPaymentChoices =
        ClaimPaymentChoices.MobileMoney;
    }

    this.submitClaimInfo.policyNo = sessionStorage.getItem('contno') || '';
    if (
      this.myFormManageClaimInit.value.claimtypeFormControl ==
      'Total redemption'
    ) {
      this.submitClaimInfo.claimType = 1;
      this.submitClaimInfo.basicClaimInfo.lastName =
        this.myFormManageClaimInit.value.lastnameFormControl;
      this.submitClaimInfo.basicClaimInfo.firstName =
        this.myFormManageClaimInit.value.firstnameFormControl;
      this.submitClaimInfo.basicClaimInfo.reasonforClaim =
        this.myFormManageClaimInit.value.reasonFormControl;
      this.submitClaimInfo.files = [];
      this.submitClaimInfo.files.push(this.iddocfile);
      this.submitClaimInfo.files.push(this.membershiplossfile);
      this.submitClaimInfo.files.push(this.closurefile);
      if (this.onbank == '1') {
        this.submitClaimInfo.claimPaymentDetels.bankname =
          this.myFormManageClaimInit.value.bankFormControl;
        this.submitClaimInfo.claimPaymentDetels.agency =
          this.myFormManageClaimInit.value.agencyFormControl;
        this.submitClaimInfo.claimPaymentDetels.bankAcctNumber =
          this.myFormManageClaimInit.value.acctnnoFormControl;
      } else if (this.onbank == '4') {
        this.submitClaimInfo.claimPaymentDetels.mobileNumber =
          this.myFormManageClaimInit.value.phoneFormControl;
      }
    } else if (
      this.myFormManageClaimInit.value.claimtypeFormControl ==
      'IAD (Absolute and Definitive Disability'
    ) {
      this.submitClaimInfo.claimType = 3;
      this.submitClaimInfo.basicClaimInfo.lastName =
        this.myFormManageClaimInit.value.lastnameFormControl;
      this.submitClaimInfo.basicClaimInfo.firstName =
        this.myFormManageClaimInit.value.firstnameFormControl;
      this.submitClaimInfo.basicClaimInfo.reasonforClaim =
        this.myFormManageClaimInit.value.reasonFormControl;
      this.submitClaimInfo.files = [];
      this.submitClaimInfo.files.push(this.lossfile);

      if (this.onbank == '1') {
        this.submitClaimInfo.claimPaymentDetels.bankname =
          this.myFormManageClaimInit.value.bankFormControl;
        this.submitClaimInfo.claimPaymentDetels.agency =
          this.myFormManageClaimInit.value.agencyFormControl;
        this.submitClaimInfo.claimPaymentDetels.bankAcctNumber =
          this.myFormManageClaimInit.value.acctnnoFormControl;
      } else if (this.onbank == '4') {
        this.submitClaimInfo.claimPaymentDetels.mobileNumber =
          this.myFormManageClaimInit.value.phoneFormControl;
      }
    } else if (
      this.myFormManageClaimInit.value.claimtypeFormControl == 'Partial Buyback'
    ) {
      this.submitClaimInfo.claimType = 4;
      this.submitClaimInfo.basicClaimInfo.lastName =
        this.myFormManageClaimInit.value.lastnameFormControl;
      this.submitClaimInfo.basicClaimInfo.firstName =
        this.myFormManageClaimInit.value.firstnameFormControl;
      this.submitClaimInfo.basicClaimInfo.reasonforClaim =
        this.myFormManageClaimInit.value.reasonFormControl;
      this.submitClaimInfo.files = [];
      this.submitClaimInfo.files.push(this.membershiplossfile);

      this.submitClaimInfo.partialBuyBackDetails.pledge =
        this.myFormManageClaimInit.value.pledgeFormControl;
      if (this.onbank == '1') {
        this.submitClaimInfo.claimPaymentDetels.bankname =
          this.myFormManageClaimInit.value.bankFormControl;
        this.submitClaimInfo.claimPaymentDetels.agency =
          this.myFormManageClaimInit.value.agencyFormControl;
        this.submitClaimInfo.claimPaymentDetels.bankAcctNumber =
          this.myFormManageClaimInit.value.acctnnoFormControl;
      } else if (this.onbank == '4') {
        this.submitClaimInfo.claimPaymentDetels.mobileNumber =
          this.myFormManageClaimInit.value.phoneFormControl;
      }
    } else if (
      this.myFormManageClaimInit.value.claimtypeFormControl ==
      'Retirement or End of contract'
    ) {
      this.submitClaimInfo.claimType = 2;
      this.submitClaimInfo.basicClaimInfo.lastName =
        this.myFormManageClaimInit.value.lastnameFormControl;
      this.submitClaimInfo.basicClaimInfo.firstName =
        this.myFormManageClaimInit.value.firstnameFormControl;
      this.submitClaimInfo.basicClaimInfo.reasonforClaim =
        this.myFormManageClaimInit.value.reasonFormControl;
      this.submitClaimInfo.files = [];
      this.submitClaimInfo.files.push(this.iddocfile);

      if (this.onbank == '1') {
        this.submitClaimInfo.claimPaymentDetels.bankname =
          this.myFormManageClaimInit.value.bankFormControl;
        this.submitClaimInfo.claimPaymentDetels.agency =
          this.myFormManageClaimInit.value.agencyFormControl;
        this.submitClaimInfo.claimPaymentDetels.bankAcctNumber =
          this.myFormManageClaimInit.value.acctnnoFormControl;
      } else if (this.onbank == '4') {
        this.submitClaimInfo.claimPaymentDetels.mobileNumber =
          this.myFormManageClaimInit.value.phoneFormControl;
      }
    }
    this.submitClaimInfo.customerEmailID = sessionStorage.getItem('mail') || '';
    this.submitClaimInfo.policyNo = sessionStorage.getItem('contno') || '';
    console.log(JSON.stringify(this.submitClaimInfo));
    if (this.myFormManageClaimInit.valid) {
      await this.infoservice
        .LifeClaimSubmit(this.submitClaimInfo)
        .subscribe(async (data) => {
          this.submitClaimInfoResp = data;
          if (this.submitClaimInfoResp.apiStatus) {
            this.showTopCenter(
              'success',
              'Success',
              'Claim Submitted Successfully'
            );
          }
        });
    }
  }
}
