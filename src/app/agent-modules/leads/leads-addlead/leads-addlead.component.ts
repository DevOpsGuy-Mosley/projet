import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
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
  // productList: string = ['AZ Assur Etudes', 'AZ Assur Solidas', 'AZ Assur Retraite', 'AZ Assur APA', 'AZ Assur Protecta', 'AZ Assurance Auto'];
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

  FGAddLead = this.formBuilder.group({
    txtFirstName: new FormControl('', [Validators.required]),
    txtLastName: new FormControl('', [Validators.required]),
    txtPhoneNo: new FormControl('', [Validators.required]),
    ddnGender: new FormControl(''),
    txtmail: new FormControl('', [Validators.required]),
    txtProfession: new FormControl(''),
    txtCompany: new FormControl(''),
    ddnMaritalStatus: new FormControl(''),
    txtNoOfChildren: new FormControl(''),
    txtMonthBudget: new FormControl(''),
    txtProperty: new FormControl(''),
    txtOtherInsurer: new FormControl(''),
    txtNameOtherInsurer: new FormControl(''),
    ddnProductOtherInsurer: new FormControl(''),
    dateNextRenewal: new FormControl(''),
    ddnProduct1: new FormControl(''),
    ddnProduct2: new FormControl(''),
    ddnProduct3: new FormControl(''),
    dateFirstContact: new FormControl(''),
    dateLastRenewal: new FormControl(''),
    timeContact: new FormControl(''),
    ddnStatus: new FormControl(''),
    dateNextContact: new FormControl(''),
    datedob: new FormControl(''),
    txtComent: new FormControl(''),
  });
  hideRequired: boolean = true;

  constructor(
    private datepipe: DatePipe,
    private CustomerService: CustomerServiceService,
    private dateAdapter: DateAdapter<Date>,
    public dialogRef: MatDialogRef<any>,
    private formBuilder: FormBuilder,
    private leadsservice: LeadsserviceService
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit(): void {
    //   this.FGAddLead.valueChanges.subscribe(form=>{
    //     if(form.txtMonthBudget){
    //       this.FGAddLead.patchValue({
    //         txtMonthBudget: this.currencypipe.transform(form.txtMonthBudget.replace(/\D/g,''),'CAD','','1.0-0','fr')
    //       },{emitEvent: false});
    //   }
    // });
  }

  onCancel() {
    this.dialogRef.close(LeadsAddleadComponent);
  }

  otherInsurerSelection(value: any) {
    this.otherinsurerselection = value;
  }
  async btnAddLead() {
    let dateNextContact: Date = this.FGAddLead.value.dateNextContact;
    this.addleadInfo.dateforContact =
      this.datepipe.transform(dateNextContact, 'dd-MM-yyyy') || '';

    let dateNextRenewal: Date = this.FGAddLead.value.dateNextRenewal;
    this.addleadInfo.nextRenewal =
      this.datepipe.transform(dateNextRenewal, 'dd-MM-yyyy') || '';

    let dateFirstContact: Date = this.FGAddLead.value.dateFirstContact;
    this.addleadInfo.firstContactDate =
      this.datepipe.transform(dateFirstContact, 'dd-MM-yyyy') || '';

    let dateLastRenewal: Date = this.FGAddLead.value.dateLastRenewal;
    this.addleadInfo.lastRecallDate =
      this.datepipe.transform(dateLastRenewal, 'dd-MM-yyyy') || '';
    this.addleadInfo.firstName = this.FGAddLead.value.txtFirstName;
    this.addleadInfo.lastName = this.FGAddLead.value.txtLastName;
    this.addleadInfo.phoneNumber = this.FGAddLead.value.txtPhoneNo;
    this.addleadInfo.emailID = this.FGAddLead.value.txtmail;
    this.addleadInfo.timeforContact = this.FGAddLead.value.timeContact;
    this.addleadInfo.status = this.FGAddLead.value.ddnStatus;
    // this.addleadInfo.productInterested=productselection.toString();
    this.addleadInfo.comments = this.FGAddLead.value.txtComent;
    this.addleadInfo.dOB = '';
    this.addleadInfo.languagePreference = '';
    this.addleadInfo.leadID = '';
    this.addleadInfo.sex = this.FGAddLead.value.ddnGender;
    this.addleadInfo.title = '';

    this.addleadInfo.profession = this.FGAddLead.value.txtProfession;
    this.addleadInfo.companyName = this.FGAddLead.value.txtCompany;
    this.addleadInfo.maritalStatus = this.FGAddLead.value.ddnMaritalStatus;
    this.addleadInfo.numberChildrenCharge =
      this.FGAddLead.value.txtNoOfChildren;
    this.addleadInfo.estimatedMonthlyBudget =
      this.FGAddLead.value.txtMonthBudget;
    this.addleadInfo.property = this.FGAddLead.value.txtProperty;
    this.addleadInfo.otherInsurer = this.FGAddLead.value.txtOtherInsurer;
    this.addleadInfo.nameOtherInsurer =
      this.FGAddLead.value.txtNameOtherInsurer;
    this.addleadInfo.productOtherInsurer =
      this.FGAddLead.value.ddnProductOtherInsurer;

    this.addleadInfo.productInterested1 = this.FGAddLead.value.ddnProduct1;
    this.addleadInfo.productInterested2 = this.FGAddLead.value.ddnProduct2;
    this.addleadInfo.productInterested3 = this.FGAddLead.value.ddnProduct3;

    let dob: any;
    dob = this.datepipe.transform(this.FGAddLead.value.datedob, 'yyyy-MM-dd');
    console.log('dob', dob);
    this.CustomerService.setDob(dob);

    console.log('req', this.addleadInfo);

    (await this.leadsservice.AddLeads(this.addleadInfo)).subscribe(
      async (data) => {
        this.addleadResp = data;
        console.log('resp', this.addleadResp);
        if (this.addleadResp.apistatus) {
          this.leadsservice.setLeadsData(this.addleadResp);
          this.dialogRef.close(LeadsAddleadComponent);
        }
      }
    );
  }
}
