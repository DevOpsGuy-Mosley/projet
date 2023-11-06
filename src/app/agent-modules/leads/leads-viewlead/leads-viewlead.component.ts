import { DatePipe } from '@angular/common';
import { Component, OnDestroy, OnInit, TrackByFunction } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { LeadsOtpPopupComponent } from '../leads-otp-popup/leads-otp-popup.component';
import { CommonService } from '&app/agent-modules/commonutilservices/common.service';
import {
  AddleadInfo,
  AddleadResp,
  GetAllleadResp,
  LeadsModels,
  leadSendOtpInfo,
  leadSendOtpresp,
} from '&app/agent-modules/models/LeadsDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { LeadsserviceService } from '&app/agent-modules/services/leadsservice.service';
import { TranslationService } from '&app/@core/utils';
import { OTHER_PRODUCT_LIST, PRODUCTS_LIST } from '&app/agent-modules';
import { ValidateDateOfBirthService } from '&app/@core/services/validateDateOfBirth-service';
import { CustomerShareService } from '&app/@shares';
import { ProductsService } from '&app/agent-modules/services/products.service';
import { Subject, takeUntil } from 'rxjs';
import { CountryModel } from '&app/agent-modules/models/country.model';
import { customerStatus } from '&app/@core/utils/status';
import { ProductsItem } from '&app/agent-modules/models/products.model';

@Component({
  selector: 'app-leads-viewlead',
  templateUrl: './leads-viewlead.component.html',
  styleUrls: ['./leads-viewlead.component.scss'],
  providers: [DatePipe, ValidateDateOfBirthService, TranslationService],
})
export class LeadsViewleadComponent implements OnInit, OnDestroy {
  unsubscribe = new Subject();

  leadsStatus = customerStatus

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
  leadsList: LeadsModels[] = [];
  leadsAllnewList: LeadsModels[] = [];

  idlead: string;
  hideRequired: boolean = true;
  otherinsurerselection: string;

  leadUpdateForm: FormGroup;

  dateofContact: string = '';
  leadSendOtpInfoReq: leadSendOtpInfo = {
    leadID: '',
    phoneNumber: '',
  };
  leadSendOtpResp: leadSendOtpresp;

  products: ProductsItem[] = [];
  otherProductList: ProductsItem[] = [];
  countries: CountryModel[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private commonService: CommonService,
    public dialogRef: MatDialogRef<any>,
    private leadsservice: LeadsserviceService,
    private CustomerService: CustomerServiceService,
    public datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
    private dialog: MatDialog,
    private translationService: TranslationService,
    private customerShareService: CustomerShareService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    private productsService: ProductsService
  ) {
    this.handleLeadUpdateForm();
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit() {
    this.translationService.handleTranslation();
    this.idlead = this.leadsservice.getLeadID();
    this.getAllleadResp = this.leadsservice.getAllLeadsData();
    this.leadsList = this.getAllleadResp?.leadDetailslist;
    this.leadsAllnewList = this.leadsList;

    this.handleInitialFormData();

    this.getProducts();
  }

  getProducts() {
    this.productsService
      .getProductsByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((products) => {
        const {directProducts} = products
        this.otherProductList = directProducts.funerale
        this.products = directProducts.saving;
      });
  }

  productListTrackBy(index: number) {
    return index;
  }
  
  handleStatusTrackBy: TrackByFunction<{label:string,value:string}> = (index, status) => status.value;

  handleInitialFormData() {
    this.leadsAllnewList?.forEach((element) => {
      if (element.leadID == this.idlead) {
        const datetime = this.commonService.stringToDate(
          element.dateforContact,
          'dd-MM-yyyy',
          '-'
        );

        const dateofBirth = this.commonService.stringToDate(
          element.dob,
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

        this.leadUpdateForm.patchValue({
          datedob: dateofBirth,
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
    });
  }

  otherInsurerSelection(value: any) {
    this.otherinsurerselection = value;
  }

  handleCreateQuote() {
    const customerData = {
      firstName: this.leadUpdateForm.value.txtFirstName,
      lastName: this.leadUpdateForm.value.txtLastName,
      phoneNumber: this.leadUpdateForm.value.txtPhoneNo,
      emailID: this.leadUpdateForm.value.txtmail,
      dateofBirth: this.leadUpdateForm.value.datedob
    };

    this.customerShareService.setCustomer(customerData);

    this.leadsservice.setLeadID(this.idlead);
    this.leadsservice.setphoneno(this.leadUpdateForm.value.txtPhoneNo);
    this.leadsservice.setemail(this.leadUpdateForm.value.txtmail);
    this.leadSendOtpInfoReq.leadID = this.idlead;
    this.leadSendOtpInfoReq.phoneNumber = this.leadUpdateForm.value.txtPhoneNo;

    this.leadsservice
      .SendLeadMobileOtp(this.leadSendOtpInfoReq)
      .subscribe(async (data) => {
        this.leadSendOtpResp = data;

        if (this.leadSendOtpResp.apistatus) {
          this.dialog.open(LeadsOtpPopupComponent);
          this.dialogRef.close(LeadsViewleadComponent);
        }
      });
  }

  handleUpdateLead() {
    let contractDate: Date = this.leadUpdateForm.value.dateNextContact;
    this.updateleadInfo.dateforContact =
      this.datepipe.transform(contractDate, 'dd-MM-yyyy') || '';

    let firstcontactdate: Date = this.leadUpdateForm.value.dateFirstContact;
    this.updateleadInfo.firstContactDate =
      this.datepipe.transform(firstcontactdate, 'dd-MM-yyyy') || '';

    let lastrecalldate: Date = this.leadUpdateForm.value.dateLastRenewal;
    this.updateleadInfo.lastRecallDate =
      this.datepipe.transform(lastrecalldate, 'dd-MM-yyyy') || '';

    const birthDate: Date = this.leadUpdateForm.value.datedob;
    this.updateleadInfo.dOB =
      this.datepipe.transform(birthDate, 'dd-MM-yyyy') || '';

    if (this.otherinsurerselection == 'Yes') {
      let nextrenewal: Date = this.leadUpdateForm.value.dateNextRenewal;
      this.updateleadInfo.nextRenewal =
        this.datepipe.transform(nextrenewal, 'dd-MM-yyyy') || '';

      this.updateleadInfo.nameOtherInsurer =
        this.leadUpdateForm.value.txtNameOtherInsurer;
      this.updateleadInfo.productOtherInsurer =
        this.leadUpdateForm.value.ddnProductOtherInsurer;
    } else {
      this.updateleadInfo.nextRenewal = '';
    }

    this.updateleadInfo.leadID = this.leadsservice.getLeadID();

    this.updateleadInfo.firstName = this.leadUpdateForm.value.txtFirstName;
    this.updateleadInfo.lastName = this.leadUpdateForm.value.txtLastName;
    (this.updateleadInfo.sex = this.leadUpdateForm.value.ddnGender),
      (this.updateleadInfo.phoneNumber = this.leadUpdateForm.value.txtPhoneNo);
    this.updateleadInfo.emailID = this.leadUpdateForm.value.txtmail;
    this.updateleadInfo.profession = this.leadUpdateForm.value.txtProfession;
    this.updateleadInfo.companyName = this.leadUpdateForm.value.txtCompany;
    this.updateleadInfo.maritalStatus =
      this.leadUpdateForm.value.ddnMaritalStatus;
    this.updateleadInfo.numberChildrenCharge =
      this.leadUpdateForm.value.txtNoOfChildren;
    this.updateleadInfo.estimatedMonthlyBudget =
      this.leadUpdateForm.value.txtMonthBudget;
    this.updateleadInfo.property = this.leadUpdateForm.value.txtProperty;
    this.updateleadInfo.productInterested1 =
      this.leadUpdateForm.value.ddnProduct1;
    this.updateleadInfo.productInterested2 =
      this.leadUpdateForm.value.ddnProduct2;
    this.updateleadInfo.productInterested3 =
      this.leadUpdateForm.value.ddnProduct3;
    this.updateleadInfo.status = this.leadUpdateForm.value.ddnStatus;
    this.updateleadInfo.timeforContact = this.leadUpdateForm.value.timeContact;
    this.updateleadInfo.comments = this.leadUpdateForm.value.txtComent;
    this.updateleadInfo.languagePreference = '';
    this.updateleadInfo.title = '';

    this.leadsservice.UpdateLeads(this.updateleadInfo).subscribe((data) => {
      this.addleadResp = data;

      if (this.addleadResp.apistatus) {
        this.dialogRef.close(LeadsViewleadComponent);
      }
    });
  }

  cancel() {
    this.dialogRef.close(LeadsViewleadComponent);
  }

  handleLeadUpdateForm() {
    this.leadUpdateForm = this.formBuilder.group({
      txtFirstName: ['', Validators.required],
      txtLastName: ['', Validators.required],
      txtPhoneNo: ['', Validators.required],
      ddnGender: ['', Validators.required],
      txtmail: ['', [Validators.required, Validators.email]],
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
      dateNextContact: [''],
      datedob: [''],
      txtComent: [''],
    });
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
