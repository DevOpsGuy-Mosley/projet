import { ProfilePolicyResp } from '&app/agent-modules/models/AgentPoliciesDS';
import {
  EditContactChangeInfo,
  BeneficaryChangeInfo,
  EditContractCustDtls,
  EditAPAContractRequestInfo,
} from '&app/agent-modules/models/PolicyUpate';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { PolicyUpdateServiceService } from '&app/agent-modules/services/policy-update-service.service';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-policy-mngpolicy-viewcont',
  templateUrl: './policy-mngpolicy-viewcont.component.html',
  styleUrls: ['./policy-mngpolicy-viewcont.component.scss'],
})
export class PolicyMngpolicyViewcontComponent implements OnInit {
  hideRequired: boolean = true;
  deathcapital: boolean = true;
  capitalipt: boolean = true;
  medicalfee: boolean = true;

  profilePolicyResp: ProfilePolicyResp;

  contractnum: string;
  contactinfo: EditContactChangeInfo[] = [];
  benfInfo: BeneficaryChangeInfo = {
    beneficaryChanged: false,
    leagalBeneficary: false,
    beneficaryInfoChangeList: [],
  };

  editContractCustDtls: EditContractCustDtls = {
    eMail: '',
    name: '',
    phoneNumber: '',
  };
  editApaReq: EditAPAContractRequestInfo = {
    custemerMail: '',
    customerDtls: this.editContractCustDtls,
    policyNo: '',
    productType: '',
    sLACategory: 0,
    files: [],
    beneficaryInfo: this.benfInfo,
    insuredChangeInfoList: [],
    contractChangeInfoList: [],
  };

  constructor(
    public datepipe: DatePipe,
    private updateservice: PolicyUpdateServiceService,
    private formBuilder: FormBuilder,
    private dialog: MatDialog,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private currencypipe: CurrencyPipe
  ) {}

  myFormViewContract = this.formBuilder.group({
    InsurerFormControl: new FormControl('', [Validators.required]),
    ContractnoFormControl: new FormControl('', [Validators.required]),
    ProductFormControl: new FormControl('', [Validators.required]),
    EffectiveDateFormControl: new FormControl('', [Validators.required]),
    DueDateFormControl: new FormControl('', [Validators.required]),
    PremiumFormControl: new FormControl('', [Validators.required]),
    DeathCapitalFormControl: new FormControl('', [Validators.required]),
    CapitalIPTFormControl: new FormControl('', [Validators.required]),
    MedicalFeesFormControl: new FormControl('', [Validators.required]),
  });
  ngOnInit(): void {
    this.profilePolicyResp =
      this.agentpoliciesservice.getCustomerPolicyDetails();

    console.log('gg', this.profilePolicyResp);

    this.myFormViewContract.valueChanges.subscribe((form) => {
      if (form.DeathCapitalFormControl) {
        this.myFormViewContract.patchValue(
          {
            DeathCapitalFormControl: this.currencypipe.transform(
              form.DeathCapitalFormControl.replace(/\D/g, '').replace(
                /^ +/,
                ''
              ),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.CapitalIPTFormControl) {
        this.myFormViewContract.patchValue(
          {
            CapitalIPTFormControl: this.currencypipe.transform(
              form.CapitalIPTFormControl.replace(/\D/g, '').replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.MedicalFeesFormControl) {
        this.myFormViewContract.patchValue(
          {
            MedicalFeesFormControl: this.currencypipe.transform(
              form.MedicalFeesFormControl.replace(/\D/g, '').replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }
    });

    if (this.profilePolicyResp.nonLifeMotorPolicies.totalPremiumTobePaid) {
      this.myFormViewContract.patchValue(
        {
          PremiumFormControl: this.currencypipe.transform(
            this.profilePolicyResp.nonLifeMotorPolicies.totalPremiumTobePaid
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

    if (this.profilePolicyResp.nonLifeMotorPolicies.dateOfEffect) {
      this.myFormViewContract.patchValue({
        EffectiveDateFormControl: this.datepipe.transform(
          this.profilePolicyResp.nonLifeMotorPolicies.dateOfEffect,
          'dd-MM-yyyy'
        ),
      });
    }
    if (this.profilePolicyResp.nonLifeMotorPolicies.dateEndEffect) {
      this.myFormViewContract.patchValue({
        DueDateFormControl: this.datepipe.transform(
          this.profilePolicyResp.nonLifeMotorPolicies.dateEndEffect,
          'dd-MM-yyyy'
        ),
      });
    }

    this.myFormViewContract.patchValue({
      InsurerFormControl: 'Allianz',
      ContractnoFormControl:
        this.profilePolicyResp.nonLifeMotorPolicies.contractNumber,
      ProductFormControl:
        this.profilePolicyResp.nonLifeMotorPolicies.product.label,
    });

    if (this.profilePolicyResp.nonLifeMotorPolicies.annexe.deathCapital) {
      this.myFormViewContract.patchValue(
        {
          DeathCapitalFormControl: this.currencypipe.transform(
            this.profilePolicyResp.nonLifeMotorPolicies.annexe.deathCapital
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
    if (this.profilePolicyResp.nonLifeMotorPolicies.annexe.disabilityCapital) {
      this.myFormViewContract.patchValue(
        {
          CapitalIPTFormControl: this.currencypipe.transform(
            this.profilePolicyResp.nonLifeMotorPolicies.annexe.disabilityCapital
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
    if (this.profilePolicyResp.nonLifeMotorPolicies.annexe.medicalFees) {
      this.myFormViewContract.patchValue(
        {
          MedicalFeesFormControl: this.currencypipe.transform(
            this.profilePolicyResp.nonLifeMotorPolicies.annexe.medicalFees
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
  }

  onDeathCapitalModify(data: boolean) {
    this.deathcapital = !data;
    if (this.contactinfo.some((x) => x.changeHead == 'Death Capital')) {
    } else {
      if (this.profilePolicyResp.nonLifeMotorPolicies.annexe != null) {
        let editDeathCapital: EditContactChangeInfo = {
          changeHead: 'Death Capital',
          oldValue: JSON.stringify(
            this.profilePolicyResp.nonLifeMotorPolicies.annexe.deathCapital
          ),
          newValue: '',
        };
        this.contactinfo.push(editDeathCapital);
      } else {
        let editDeathCapital: EditContactChangeInfo = {
          changeHead: 'Death Capital',
          oldValue: '',
          newValue: '',
        };
        this.contactinfo.push(editDeathCapital);
      }
    }

    this.myFormViewContract
      .get('DeathCapitalFormControl')
      ?.valueChanges.subscribe((selectedValue) => {
        this.contactinfo.forEach((x) => {
          if (x.changeHead == 'Death Capital') {
            x.newValue = selectedValue;
          }
        });
      });
  }

  onCapitaliptModify(capital: boolean) {
    this.capitalipt = !capital;
    if (this.contactinfo.some((x) => x.changeHead == 'Capital ipt')) {
    } else {
      if (this.profilePolicyResp.nonLifeMotorPolicies.annexe != null) {
        let editDeathCapital: EditContactChangeInfo = {
          changeHead: 'Capital ipt',
          oldValue: JSON.stringify(
            this.profilePolicyResp.nonLifeMotorPolicies.annexe.disabilityCapital
          ),
          newValue: '',
        };
        this.contactinfo.push(editDeathCapital);
      } else {
        let editDeathCapital: EditContactChangeInfo = {
          changeHead: 'Capital ipt',
          oldValue: '',
          newValue: '',
        };
        this.contactinfo.push(editDeathCapital);
      }
    }

    this.myFormViewContract
      .get('CapitalIPTFormControl')
      ?.valueChanges.subscribe((selectedValue) => {
        this.contactinfo.forEach((x) => {
          if (x.changeHead == 'Capital ipt') {
            x.newValue = selectedValue;
          }
        });
      });
  }

  onMedicalFeeModify(medical: boolean) {
    this.medicalfee = !medical;
    if (this.contactinfo.some((x) => x.changeHead == 'Medical Fees')) {
    } else {
      if (this.profilePolicyResp.nonLifeMotorPolicies.annexe != null) {
        let editDeathCapital: EditContactChangeInfo = {
          changeHead: 'Medical Fees',
          oldValue: JSON.stringify(
            this.profilePolicyResp.nonLifeMotorPolicies.annexe.medicalFees
          ),
          newValue: '',
        };
        this.contactinfo.push(editDeathCapital);
      } else {
        let editDeathCapital: EditContactChangeInfo = {
          changeHead: 'Medical Fees',
          oldValue: '',
          newValue: '',
        };
        this.contactinfo.push(editDeathCapital);
      }
    }

    this.myFormViewContract
      .get('MedicalFeesFormControl')
      ?.valueChanges.subscribe((selectedValue) => {
        this.contactinfo.forEach((x) => {
          if (x.changeHead == 'Medical Fees') {
            x.newValue = selectedValue;
          }
        });
      });
  }

  fnContractInfo() {
    this.agentpoliciesservice.setdeathcapbind(
      this.myFormViewContract.value.DeathCapitalFormControl
    );
    this.agentpoliciesservice.setcapitalipt(
      this.myFormViewContract.value.CapitalIPTFormControl
    );
    this.agentpoliciesservice.setmedfee(
      this.myFormViewContract.value.MedicalFeesFormControl
    );

    this.editApaReq.contractChangeInfoList = this.contactinfo;
    console.log('req1', this.editApaReq);
    this.updateservice.g_fnSetViewApaReq(JSON.stringify(this.editApaReq));
  }
}
