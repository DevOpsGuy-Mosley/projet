import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';

import { PolicyMngpolicyViewlifecontMdfyOthersComponent } from '../policy-mngpolicy-viewlifecont-mdfy-others/policy-mngpolicy-viewlifecont-mdfy-others.component';
import { PolicyMngpolicyViewlifecontMdfyStatusComponent } from '../policy-mngpolicy-viewlifecont-mdfy-status/policy-mngpolicy-viewlifecont-mdfy-status.component';
import { ProfilePolicyResp } from '&app/agent-modules/models/AgentPoliciesDS';
import {
  BeneficaryChangeInfo,
  EditContactChangeInfo,
  EditContractCustDtls,
  EditContractRequestInfo,
} from '&app/agent-modules/models/PolicyUpate';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { PolicyUpdateServiceService } from '&app/agent-modules/services/policy-update-service.service';

@Component({
  selector: 'app-policy-mngpolicy-viewlifecont',
  templateUrl: './policy-mngpolicy-viewlifecont.component.html',
  styleUrls: ['./policy-mngpolicy-viewlifecont.component.scss'],
})
export class PolicyMngpolicyViewlifecontComponent implements OnInit {
  hideRequired: boolean = true;
  date: string;
  profilePolicyResp: ProfilePolicyResp;
  statusvalue: string = '';
  deathcapital: number;
  periodicity: string = '';
  newcontribution: number;
  status: boolean = true;
  deathmodify: boolean = true;
  modify: boolean = true;
  modifycontribn: any;
  periodicitymodify: boolean = true;
  statusbind: string = '';
  periodicitybind: string = '';
  deathcapbind: number;
  contrbtnbind: number;

  beneficaryChangeInfo: BeneficaryChangeInfo = {
    beneficaryChanged: false,
    leagalBeneficary: false,
    beneficaryInfoChangeList: [],
  };
  statusInfo: EditContactChangeInfo[] = [];
  contributionInfo: EditContactChangeInfo[] = [];
  editContractCustDtls: EditContractCustDtls = {
    eMail: '',
    name: '',
    phoneNumber: '',
  };
  editContractReq: EditContractRequestInfo = {
    custemerMail: '',
    customerDtls: this.editContractCustDtls,
    policyNo: '',
    productType: '',
    sLACategory: 6,
    beneficaryInfo: this.beneficaryChangeInfo,
    files: [],
    subscriberChangeInfoList: [],
    insuredChangeInfoList: [],
    statusChangeInfoList: this.statusInfo,
    contribuitionChangeInfo: this.contributionInfo,
  };

  myFormViewLifeContract = this.formBuilder.group({
    amountFormControl: new FormControl(''),
    numofcontrbtnFormControl: new FormControl(''),
    contractnumFormControl: new FormControl(''),
    productnameFormControl: new FormControl(''),
    statusFormControl: new FormControl(''),
    optsubFormControl: new FormControl(''),
    deathcapFormControl: new FormControl(''),
    annualpremiumFormControl: new FormControl(''),
    contrbtnFormControl: new FormControl(''),
    periodicityFormControl: new FormControl(''),
    dateofsubFormControl: new FormControl(''),
    durationofcontractFormControl: new FormControl(''),
  });

  constructor(
    public datepipe: DatePipe,
    private formBuilder: FormBuilder,
    private dialog: MatDialog,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private updateservice: PolicyUpdateServiceService,
    private currencypipe: CurrencyPipe
  ) {}

  ngOnInit(): void {
    this.profilePolicyResp =
      this.agentpoliciesservice.getCustomerPolicyDetails();

    this.date = this.profilePolicyResp.lifePolicies.cir_of_date;

    let periodicity: string = '';
    if (this.profilePolicyResp.lifePolicies.periodicity == 0) {
      periodicity = 'MONTHLY';
    } else if (this.profilePolicyResp.lifePolicies.periodicity == 1) {
      periodicity = 'QUARTERLY';
    } else if (this.profilePolicyResp.lifePolicies.periodicity == 2) {
      periodicity = 'BIANNUAL';
    } else if (this.profilePolicyResp.lifePolicies.periodicity == 3) {
      periodicity = 'YEARLY';
    }

    if (this.profilePolicyResp.lifePolicies.subscriber.creation) {
      this.myFormViewLifeContract.patchValue({
        dateofsubFormControl: this.datepipe.transform(
          this.profilePolicyResp.lifePolicies.subscriber.creation,
          'dd-MM-yyyy'
        ),
      });
    }

    if (this.profilePolicyResp.lifePolicies.cir) {
      this.myFormViewLifeContract.patchValue(
        {
          amountFormControl: this.currencypipe.transform(
            this.profilePolicyResp.lifePolicies.cir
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

    if (this.profilePolicyResp.lifePolicies.guaranteedCapital) {
      this.myFormViewLifeContract.patchValue(
        {
          deathcapFormControl: this.currencypipe.transform(
            this.profilePolicyResp.lifePolicies.guaranteedCapital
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

    if (this.profilePolicyResp.lifePolicies.premium) {
      this.myFormViewLifeContract.patchValue(
        {
          contrbtnFormControl: this.currencypipe.transform(
            this.profilePolicyResp.lifePolicies.premium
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

    this.myFormViewLifeContract.patchValue({
      // amountFormControl:this.profilePolicyResp.lifePolicies.cir,
      numofcontrbtnFormControl:
        this.profilePolicyResp.lifePolicies.countOfContribution,
      contractnumFormControl:
        this.profilePolicyResp.lifePolicies.contractNumber,
      productnameFormControl:
        this.profilePolicyResp.lifePolicies.plan.productModel.label,
      statusFormControl: this.profilePolicyResp.lifePolicies.policyStatus.label,
      optsubFormControl: this.profilePolicyResp.lifePolicies.option.label,
      // deathcapFormControl: this.profilePolicyResp.lifePolicies.guaranteedCapital,
      annualpremiumFormControl:
        this.profilePolicyResp.lifePolicies.annualPremium,
      // contrbtnFormControl: this.profilePolicyResp.lifePolicies.premium,
      periodicityFormControl: periodicity,
      durationofcontractFormControl:
        this.profilePolicyResp.lifePolicies.durationOfContribution,
    });
  }

  btnModifyStatus(data: boolean) {
    this.status = !data;

    let editStatus: EditContactChangeInfo = {
      changeHead: '',
      oldValue: '',
      newValue: '',
    };
    editStatus.changeHead = 'Status';
    editStatus.oldValue = this.myFormViewLifeContract.value.statusFormControl;

    let dialogbox = this.dialog.open(
      PolicyMngpolicyViewlifecontMdfyStatusComponent
    );
    dialogbox.afterClosed().subscribe((data) => {
      this.statusvalue = this.agentpoliciesservice.getStatus();
      if (this.statusvalue == '1') {
        this.myFormViewLifeContract.patchValue({
          statusFormControl: 'CONTRAT ACTIF',
        });

        this.statusbind = 'CONTRAT ACTIF';
      } else if (this.statusvalue == '2') {
        this.myFormViewLifeContract.patchValue({
          statusFormControl: 'CONTRAT INACTIF',
        });
        this.statusbind = 'CONTRAT INACTIF';
      }
      editStatus.newValue = this.myFormViewLifeContract.value.statusFormControl;
      this.statusInfo.push(editStatus);
    });
  }

  btnModifyDeathCapital(data: boolean) {
    this.deathmodify = !data;
    this.modify = true;
    this.periodicitymodify = true;

    sessionStorage.setItem('deathcap', JSON.stringify(this.deathmodify));
    sessionStorage.setItem('contribution', JSON.stringify(this.modify));
    sessionStorage.setItem(
      'periodicity',
      JSON.stringify(this.periodicitymodify)
    );

    let editDeathCapital: EditContactChangeInfo = {
      changeHead: '',
      oldValue: '',
      newValue: '',
    };

    editDeathCapital.changeHead = 'Death Capital';
    if (this.myFormViewLifeContract.value.deathcapFormControl == '') {
      editDeathCapital.oldValue = '0';
    } else {
      editDeathCapital.oldValue =
        this.myFormViewLifeContract.value.deathcapFormControl;
    }

    let dialogbox = this.dialog.open(
      PolicyMngpolicyViewlifecontMdfyOthersComponent,
      {
        height: '40%',
        width: '60%',
      }
    );

    dialogbox.afterClosed().subscribe((data) => {
      this.deathcapital = this.agentpoliciesservice.getDeathcapital();

      this.myFormViewLifeContract.patchValue({
        deathcapFormControl: this.deathcapital,
      });

      editDeathCapital.newValue =
        this.myFormViewLifeContract.value.deathcapFormControl;
      this.contributionInfo.push(editDeathCapital);
    });
  }

  btnModifyContribution(data: boolean) {
    this.modify = !data;
    this.deathmodify = true;
    this.periodicitymodify = true;

    sessionStorage.setItem('contribution', JSON.stringify(this.modify));
    sessionStorage.setItem('deathcap', JSON.stringify(this.deathmodify));
    sessionStorage.setItem(
      'periodicity',
      JSON.stringify(this.periodicitymodify)
    );

    let editCotrinution: EditContactChangeInfo = {
      changeHead: '',
      oldValue: '',
      newValue: '',
    };

    editCotrinution.changeHead = 'Contribution';

    if (this.myFormViewLifeContract.value.contrbtnFormControl == '') {
      editCotrinution.oldValue = '0';
    } else {
      editCotrinution.oldValue =
        this.myFormViewLifeContract.value.contrbtnFormControl;
    }

    let dialogbox = this.dialog.open(
      PolicyMngpolicyViewlifecontMdfyOthersComponent,
      {
        height: '40%',
        width: '60%',
      }
    );
    dialogbox.afterClosed().subscribe((data) => {
      this.newcontribution = this.agentpoliciesservice.getNewcontribution();

      this.myFormViewLifeContract.patchValue({
        contrbtnFormControl: this.newcontribution,
      });

      editCotrinution.newValue =
        this.myFormViewLifeContract.value.contrbtnFormControl;
      this.contributionInfo.push(editCotrinution);
    });
  }

  btnModifyPeriodicity(data: boolean) {
    this.periodicitymodify = !data;
    this.deathmodify = true;
    this.modify = true;

    sessionStorage.setItem(
      'periodicity',
      JSON.stringify(this.periodicitymodify)
    );
    sessionStorage.setItem('deathcap', JSON.stringify(this.deathmodify));
    sessionStorage.setItem('contribution', JSON.stringify(this.modify));
    let editPeriodicity: EditContactChangeInfo = {
      changeHead: '',
      oldValue: '',
      newValue: '',
    };

    editPeriodicity.changeHead = 'Periodicity';

    let dialogbox = this.dialog.open(
      PolicyMngpolicyViewlifecontMdfyOthersComponent,
      {
        height: '40%',
        width: '60%',
      }
    );
    dialogbox.afterClosed().subscribe((data) => {
      this.periodicity = this.agentpoliciesservice.getPeriodicity();

      let periodicity: string = '';
      if (this.periodicity == 'MONTHLY') {
        periodicity = 'MONTHLY';
        this.periodicitybind = 'MONTHLY';
      } else if (this.periodicity == 'QUARTERLY') {
        periodicity = 'QUARTERLY';
        this.periodicitybind = 'QUARTERLY';
      } else if (this.periodicity == 'BIANNUAL') {
        periodicity = 'BIANNUAL';
        this.periodicitybind = 'BIANNUAL';
      } else if (this.periodicity == 'YEARLY') {
        periodicity = 'YEARLY';
        this.periodicitybind = 'YEARLY';
      }

      this.myFormViewLifeContract.patchValue({
        periodicityFormControl: periodicity,
      });

      editPeriodicity.newValue =
        this.myFormViewLifeContract.value.periodicityFormControl;
      this.contributionInfo.push(editPeriodicity);
    });
  }

  fnContractInfo() {
    this.agentpoliciesservice.setstatusbind(
      this.myFormViewLifeContract.value.statusFormControl
    );
    this.agentpoliciesservice.setperiodicitybind(
      this.myFormViewLifeContract.value.periodicityFormControl
    );
    this.agentpoliciesservice.setdeathcapbind(
      this.myFormViewLifeContract.value.deathcapFormControl
    );
    this.agentpoliciesservice.setcontrbtnbind(
      this.myFormViewLifeContract.value.contrbtnFormControl
    );

    this.editContractReq.contribuitionChangeInfo = this.contributionInfo;
    this.updateservice.g_fnSetViewLifeReq(JSON.stringify(this.editContractReq));
  }
}
