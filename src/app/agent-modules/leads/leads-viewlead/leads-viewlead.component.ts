import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { LeadsOtpPopupComponent } from '../leads-otp-popup/leads-otp-popup.component';
import { CommonService } from '&app/agent-modules/commonutilservices/common.service';
import {
  AddleadInfo,
  AddleadResp,
  GetAllleadResp,
  leadSendOtpInfo,
  leadSendOtpresp,
} from '&app/agent-modules/models/LeadsDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { LeadsserviceService } from '&app/agent-modules/services/leadsservice.service';

@Component({
  selector: 'app-leads-viewlead',
  templateUrl: './leads-viewlead.component.html',
  styleUrls: ['./leads-viewlead.component.scss'],
  providers: [DatePipe],
})
export class LeadsViewleadComponent implements OnInit {
  updateleadInfo: AddleadInfo = {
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
  getAllleadResp: GetAllleadResp;
  addleadInfo: AddleadInfo[] = [];
  leadsList: AddleadInfo[] = [];
  leadsAllnewList: AddleadInfo[] = [];

  idlead: string;
  hideRequired: boolean = true;
  otherinsurerselection: string;

  FGViewLead = this.formBuilder.group({
    txtFirstName: new FormControl('', [Validators.required]),
    txtLastName: new FormControl('', [Validators.required]),
    txtPhoneNo: new FormControl(''),
    ddnGender: new FormControl(''),
    txtmail: new FormControl(''),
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

  dateofContact: string = '';
  leadSendOtpInfoReq: leadSendOtpInfo = {
    leadID: '',
    phoneNumber: '',
  };
  leadSendOtpResp: leadSendOtpresp;
  // date:any;
  constructor(
    private formBuilder: FormBuilder,
    private commonService: CommonService,
    public dialogRef: MatDialogRef<any>,
    private leadsservice: LeadsserviceService,
    private CustomerService: CustomerServiceService,
    public datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
    private dialog: MatDialog
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit(): void {
    this.idlead = this.leadsservice.getLeadID();
    this.getAllleadResp = this.leadsservice.getAllLeadsData();
    this.leadsList = this.getAllleadResp.leadDetailslist;
    this.leadsAllnewList = this.leadsList;
    let dob: any;
    dob = this.CustomerService.getDob();

    this.FGViewLead.patchValue({
      datedob: dob,
    });

    console.log('ddd', this.getAllleadResp);

    this.leadsAllnewList.forEach((element) => {
      if (element.leadID == this.idlead) {
        let datetime = this.commonService.stringToDate(
          element.dateforContact,
          'dd-MM-yyyy',
          '-'
        );

        let datetimenextRenewal = this.commonService.stringToDate(
          element.nextRenewal,
          'dd-MM-yyyy',
          '-'
        );
        let datetimefirstContactDate = this.commonService.stringToDate(
          element.firstContactDate,
          'dd-MM-yyyy',
          '-'
        );
        let datetimelastRecallDate = this.commonService.stringToDate(
          element.lastRecallDate,
          'dd-MM-yyyy',
          '-'
        );
        let dob: any;
        dob = this.CustomerService.getDob();

        this.FGViewLead.patchValue({
          datedob: dob,
          txtFirstName: element.firstName,
          txtLastName: element.lastName,
          txtPhoneNo: element.phoneNumber,
          ddnGender: element.sex,
          txtmail: element.emailID,
          txtProfession: element.profession,
          txtCompany: element.companyName,
          ddnMaritalStatus: element.maritalStatus,
          txtNoOfChildren: element.numberChildrenCharge,
          txtMonthBudget: element.estimatedMonthlyBudget,
          txtProperty: element.property,
          txtOtherInsurer: element.otherInsurer,
          txtNameOtherInsurer: element.nameOtherInsurer,
          ddnProductOtherInsurer: element.productOtherInsurer,
          dateNextRenewal: datetimenextRenewal,
          ddnProduct1: element.productInterested1,
          ddnProduct2: element.productInterested2,
          ddnProduct3: element.productInterested3,
          dateFirstContact: datetimefirstContactDate,
          dateLastRenewal: datetimelastRecallDate,
          timeContact: element.timeforContact,
          ddnStatus: element.status,
          dateNextContact: datetime,
          txtComent: element.comments,
        });
      }

      console.log('hello', element);
    });

    console.log('hiiii', this.leadsAllnewList);
  }

  btnCancel() {
    this.dialogRef.close(LeadsViewleadComponent);
  }

  otherInsurerSelection(value: any) {
    this.otherinsurerselection = value;
  }

  btnCreateQuote() {
    this.leadsservice.setLeadID(this.idlead);
    this.leadsservice.setphoneno(this.FGViewLead.value.txtPhoneNo);
    this.leadsservice.setemail(this.FGViewLead.value.txtmail);
    this.leadSendOtpInfoReq.leadID = this.idlead;
    this.leadSendOtpInfoReq.phoneNumber = this.FGViewLead.value.txtPhoneNo;

    console.log('hi', this.leadSendOtpInfoReq);

    this.leadsservice
      .SendLeadMobileOtp(this.leadSendOtpInfoReq)
      .subscribe(async (data) => {
        this.leadSendOtpResp = data;

        if (this.leadSendOtpResp.apistatus) {
          this.dialog.open(LeadsOtpPopupComponent);
          this.dialogRef.close(LeadsViewleadComponent);
        }
        console.log('hiiii', this.leadSendOtpResp);
      });
  }
  async btnUpdate() {
    let contractDate: Date = this.FGViewLead.value.dateNextContact;
    this.updateleadInfo.dateforContact =
      this.datepipe.transform(contractDate, 'dd-MM-yyyy') || '';

    let firstcontactdate: Date = this.FGViewLead.value.dateFirstContact;
    this.updateleadInfo.firstContactDate =
      this.datepipe.transform(firstcontactdate, 'dd-MM-yyyy') || '';

    let lastrecalldate: Date = this.FGViewLead.value.dateLastRenewal;
    this.updateleadInfo.lastRecallDate =
      this.datepipe.transform(lastrecalldate, 'dd-MM-yyyy') || '';

    if (this.otherinsurerselection == 'Yes') {
      let nextrenewal: Date = this.FGViewLead.value.dateNextRenewal;
      this.updateleadInfo.nextRenewal =
        this.datepipe.transform(nextrenewal, 'dd-MM-yyyy') || '';

      this.updateleadInfo.nameOtherInsurer =
        this.FGViewLead.value.txtNameOtherInsurer;
      this.updateleadInfo.productOtherInsurer =
        this.FGViewLead.value.ddnProductOtherInsurer;
    } else {
      this.updateleadInfo.nextRenewal = '';
    }

    this.updateleadInfo.leadID = this.leadsservice.getLeadID();

    this.updateleadInfo.firstName = this.FGViewLead.value.txtFirstName;
    this.updateleadInfo.lastName = this.FGViewLead.value.txtLastName;
    (this.updateleadInfo.sex = this.FGViewLead.value.ddnGender),
      (this.updateleadInfo.phoneNumber = this.FGViewLead.value.txtPhoneNo);
    this.updateleadInfo.emailID = this.FGViewLead.value.txtmail;
    this.updateleadInfo.profession = this.FGViewLead.value.txtProfession;
    this.updateleadInfo.companyName = this.FGViewLead.value.txtCompany;
    this.updateleadInfo.maritalStatus = this.FGViewLead.value.ddnMaritalStatus;
    this.updateleadInfo.numberChildrenCharge =
      this.FGViewLead.value.txtNoOfChildren;
    this.updateleadInfo.estimatedMonthlyBudget =
      this.FGViewLead.value.txtMonthBudget;
    this.updateleadInfo.property = this.FGViewLead.value.txtProperty;
    this.updateleadInfo.productInterested1 = this.FGViewLead.value.ddnProduct1;
    this.updateleadInfo.productInterested2 = this.FGViewLead.value.ddnProduct2;
    this.updateleadInfo.productInterested3 = this.FGViewLead.value.ddnProduct3;
    this.updateleadInfo.status = this.FGViewLead.value.ddnStatus;
    this.updateleadInfo.timeforContact = this.FGViewLead.value.timeContact;
    this.updateleadInfo.comments = this.FGViewLead.value.txtComent;
    this.updateleadInfo.dOB = '';
    this.updateleadInfo.languagePreference = '';
    this.updateleadInfo.title = '';

    (await this.leadsservice.UpdateLeads(this.updateleadInfo)).subscribe(
      async (data) => {
        this.addleadResp = data;

        if (this.addleadResp.apistatus) {
          this.dialogRef.close(LeadsViewleadComponent);
        }
      }
    );
  }
}
