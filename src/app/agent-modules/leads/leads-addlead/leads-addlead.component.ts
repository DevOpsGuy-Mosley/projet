import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { AddleadInfo, AddleadResp } from '../../models/LeadsDS';
import { CustomerServiceService } from '../../services/customer-service.service';
import { LeadsserviceService } from '../../services/leadsservice.service';

@Component({
  selector: 'app-leads-addlead',
  templateUrl: './leads-addlead.component.html',
  styleUrls: ['./leads-addlead.component.scss'],
  providers: [DatePipe],
})
export class LeadsAddleadComponent implements OnInit {
  productList: string[] = [
    'AZ Assistance Voyage',
    'AZ Assur Etudes',
    'AZ Assur Solidas',
    'AZ Assur Retraite',
    'AZ Assur Santé',
    'AZ Assurance Scolaire',
    'AZ Bancassurance',
    'AZ MR Pro',
    'AZ Assur APA',
    'AZ Assur Protecta',
    'AZenLife',
    'AZ Flotte Auto',
    'AZ Tous Risques Chantier',
    'AZ Multrisque Habitation',
    'AZ Assur Homme Clé',
    'AZ Assurance Transport',
    'AZ Prévoyance Décès Entreprises',
    'AZ Retraite Entreprise',
    'AZ Assur IFC',
    'AZ Assurance Auto',
  ];

  otherProductList: string[] = [
    'Assistance Voyage',
    'Assurance Etudes',
    'Assurance Décès',
    'Assurance Epargne',
    'Assurance Santé',
    'Assurance Scolaire',
    'BancAssurance',
    'Assurance Auto',
    'Multirisque Habitation',
    'Assurance Homme Clé',
    'Assurance IFC',
    'MR Pro',
    'Flotte Auto',
    'Tous Risques Chantier',
    'Assurance Transport',
    'Prévoyance Décès Entreprises',
    'Retraite Entreprise',
     'APA Entreprise',
     'Santé Entreprise',
     'Autre'
  ];
  
  maritalStatus: string[] = ['single', 'married', 'divorced'];
  time: any;
  otherinsurerselection: string;
  addleadInfo: AddleadInfo = {
    leadID: '',
    lastName: '',
    firstName: '',
    phoneNumber: '',
    emailID: '',
    title: '',
    dOB: '',
    sex: '',
    languagePreference: '',
    dateforContact: '',
    timeforContact: '',
    status: '',
    productInterested: '',
    comments: '',
    profession: '',
    companyName: '',
    maritalStatus: '',
    numberChildrenCharge: '',
    estimatedMonthlyBudget: '',
    property: '',
    otherInsurer: '',
    nameOtherInsurer: '',
    productOtherInsurer: '',
    nextRenewal: '',
    productInterested1: '',
    productInterested2: '',
    productInterested3: '',
    firstContactDate: '',
    lastRecallDate: '',
  };
  addleadResp: AddleadResp;

  leadAddForm: FormGroup;
  hideRequired: boolean = true;

  constructor(
    private datepipe: DatePipe,
    private CustomerService: CustomerServiceService,
    private dateAdapter: DateAdapter<Date>,
    public dialogRef: MatDialogRef<any>,
    private formBuilder: FormBuilder,
    private leadsservice: LeadsserviceService
  ) {
    this.handleLeadAddForm();
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit(): void {}

  onCancel() {
    this.dialogRef.close(LeadsAddleadComponent);
  }

  trackMaritalStatus(index: number) {
    return index;
  }

  leadTrackBy(index: number) {
    return index;
  }
  otherInsurerSelection(value: any) {
    this.otherinsurerselection = value;
  }

  async btnAddLead() {
    console.log('leadAddForm.value', this.leadAddForm.value);
    let dateNextContact: Date = this.leadAddForm.value.dateNextContact;
    this.addleadInfo.dateforContact =
      this.datepipe.transform(dateNextContact, 'dd-MM-yyyy') || '';

    let dateNextRenewal: Date = this.leadAddForm.value.dateNextRenewal;
    this.addleadInfo.nextRenewal =
      this.datepipe.transform(dateNextRenewal, 'dd-MM-yyyy') || '';

    let dateFirstContact: Date = this.leadAddForm.value.dateFirstContact;
    this.addleadInfo.firstContactDate =
      this.datepipe.transform(dateFirstContact, 'dd-MM-yyyy') || '';

    let dateLastRenewal: Date = this.leadAddForm.value.dateLastRenewal;
    this.addleadInfo.lastRecallDate =
      this.datepipe.transform(dateLastRenewal, 'dd-MM-yyyy') || '';
    this.addleadInfo.firstName = this.leadAddForm.value.txtFirstName;
    this.addleadInfo.lastName = this.leadAddForm.value.txtLastName;
    this.addleadInfo.phoneNumber = this.leadAddForm.value.txtPhoneNo;
    this.addleadInfo.emailID = this.leadAddForm.value.txtmail;
    this.addleadInfo.timeforContact = this.leadAddForm.value.timeContact;
    this.addleadInfo.status = this.leadAddForm.value.ddnStatus;
    // this.addleadInfo.productInterested=productselection.toString();
    this.addleadInfo.comments = this.leadAddForm.value.txtComent;
    this.addleadInfo.dOB = '';
    this.addleadInfo.languagePreference = '';
    this.addleadInfo.leadID = '';
    this.addleadInfo.sex = this.leadAddForm.value.ddnGender;
    this.addleadInfo.title = '';

    this.addleadInfo.profession = this.leadAddForm.value.txtProfession;
    this.addleadInfo.companyName = this.leadAddForm.value.txtCompany;
    this.addleadInfo.maritalStatus = this.leadAddForm.value.ddnMaritalStatus;
    this.addleadInfo.numberChildrenCharge =
      this.leadAddForm.value.txtNoOfChildren.toString();
    this.addleadInfo.estimatedMonthlyBudget =
      this.leadAddForm.value.txtMonthBudget.toString();
    this.addleadInfo.property = this.leadAddForm.value.txtProperty;
    this.addleadInfo.otherInsurer = this.leadAddForm.value.txtOtherInsurer;
    this.addleadInfo.nameOtherInsurer =
      this.leadAddForm.value.txtNameOtherInsurer;
    this.addleadInfo.productOtherInsurer =
      this.leadAddForm.value.ddnProductOtherInsurer;

    this.addleadInfo.productInterested1 = this.leadAddForm.value.ddnProduct1;
    this.addleadInfo.productInterested2 = this.leadAddForm.value.ddnProduct2;
    this.addleadInfo.productInterested3 = this.leadAddForm.value.ddnProduct3;

    let dob: any;
    dob = this.datepipe.transform(this.leadAddForm.value.datedob, 'yyyy-MM-dd');
    this.CustomerService.setDob(dob);

    (await this.leadsservice.AddLeads(this.addleadInfo)).subscribe(
      async (data) => {
        this.addleadResp = data;
        if (this.addleadResp.apistatus) {
          this.leadsservice.setLeadsData(this.addleadResp);
          this.dialogRef.close(LeadsAddleadComponent);
        }
      }
    );
  }

  handleLeadAddForm() {
    this.leadAddForm = this.formBuilder.group({
      txtFirstName: ['', Validators.required],
      txtLastName: ['', Validators.required],
      txtPhoneNo: ['', Validators.required],
      ddnGender: ['', Validators.required],
      txtmail: ['', Validators.required],
      txtProfession: [''],
      txtCompany: [''],
      ddnMaritalStatus: [''],
      txtNoOfChildren: [''],
      txtMonthBudget: [''],
      txtProperty: [''],
      txtOtherInsurer: [''],
      txtNameOtherInsurer: [''],
      ddnProductOtherInsurer: [''],
      dateNextRenewal: [''],
      ddnProduct1: [''],
      ddnProduct2: [''],
      ddnProduct3: [''],
      dateFirstContact: ['', Validators.required],
      dateLastRenewal: ['', Validators.required],
      timeContact: [''],
      ddnStatus: [''],
      dateNextContact: ['', Validators.required],
      datedob: [''],
      txtComent: [''],
    });
  }
}
