import { DatePipe } from '@angular/common';
import { Component, OnInit, TrackByFunction } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { AddleadInfo, AddleadResp } from '../../models/LeadsDS';
import { CustomerServiceService } from '../../services/customer-service.service';
import { LeadsserviceService } from '../../services/leadsservice.service';
import { MARITAL_STATUS } from '&app/agent-modules/constants';
import { ValidateDateOfBirthService } from '&app/@core/services/validateDateOfBirth-service';
import { ProductsService } from '&app/agent-modules/services/products.service';
import { Subject, takeUntil } from 'rxjs';
import { customerStatus } from '&app/@core/utils/status';
import { Status } from '&app/@shares';
import { ProductsItem } from '&app/agent-modules/models/products.model';

@Component({
  selector: 'app-leads-addlead',
  templateUrl: './leads-addlead.component.html',
  styleUrls: ['./leads-addlead.component.scss'],
  providers: [DatePipe, ValidateDateOfBirthService],
})
export class LeadsAddleadComponent implements OnInit {
  productsList: ProductsItem[] = [];
  unsubscribe = new Subject();
  otherProductList: ProductsItem[] = [];

  maritalStatus: string[] = MARITAL_STATUS;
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

  leadsStatus = customerStatus

  constructor(
    private datepipe: DatePipe,
    private CustomerService: CustomerServiceService,
    private dateAdapter: DateAdapter<Date>,
    public dialogRef: MatDialogRef<any>,
    private formBuilder: FormBuilder,
    private leadsservice: LeadsserviceService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    private productsService: ProductsService
  ) {
    this.handleLeadAddForm();
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit() {
    this.getProducts();
  }

  handleStatusTrackBy: TrackByFunction<{ label: string; value: string }> = (
    index,
    status
  ) => status.value;

  getProducts() {
    this.productsService
      .getProductsByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((products) => {
        const {directProducts} = products
        this.otherProductList = directProducts.funerale;
        this.productsList = directProducts.saving;
      });
  }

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

  btnAddLead() {
    let dateNextContact: Date = this.leadAddForm.value.dateNextContact;
    this.addleadInfo.dateforContact =
      this.datepipe.transform(dateNextContact, 'dd-MM-yyyy') || '';

    let dateNextRenewal: Date = this.leadAddForm.value.dateNextRenewal;
    this.addleadInfo.nextRenewal =
      this.datepipe.transform(dateNextRenewal, 'dd-MM-yyyy') || '';

    let dateFirstContact: Date = this.leadAddForm.value.dateFirstContact;
    this.addleadInfo.firstContactDate =
      this.datepipe.transform(dateFirstContact, 'dd-MM-yyyy') || '';

    const birthDate: Date = this.leadAddForm.value.datedob;
    this.addleadInfo.dOB =
      this.datepipe.transform(birthDate, 'dd-MM-yyyy') || '';

    let dateLastRenewal: Date = this.leadAddForm.value.dateLastRenewal;
    this.addleadInfo.lastRecallDate =
      this.datepipe.transform(dateLastRenewal, 'dd-MM-yyyy') || '';
    this.addleadInfo.firstName = this.leadAddForm.value.txtFirstName;
    this.addleadInfo.lastName = this.leadAddForm.value.txtLastName;
    this.addleadInfo.phoneNumber = this.leadAddForm.value.txtPhoneNo;
    this.addleadInfo.emailID = this.leadAddForm.value.txtmail;
    this.addleadInfo.timeforContact = this.leadAddForm.value.timeContact;
    this.addleadInfo.status = this.leadAddForm.value.ddnStatus;
    this.addleadInfo.comments = this.leadAddForm.value.txtComent;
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

    const dob: string =
      this.datepipe.transform(this.leadAddForm.value.datedob, 'yyyy-MM-dd') ??
      '';
    this.CustomerService.setDob(dob);

    this.leadsservice.AddLeads(this.addleadInfo).subscribe(async (data) => {
      this.addleadResp = data;
      if (this.addleadResp.apistatus) {
        this.leadsservice.setLeadsData(this.addleadResp);
        this.dialogRef.close(LeadsAddleadComponent);
      }
    });
  }

  handleLeadAddForm() {
    this.leadAddForm = this.formBuilder.group({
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
      ddnStatus: [Status.WAINTING],
      dateNextContact: ['', Validators.required],
      datedob: [''],
      txtComent: [''],
    });
  }

  handleAgeValidations(dateOfBirth: Date) {
    this.validateDateOfBirthService.handleAgeValidations(
      dateOfBirth,
      this.leadAddForm,
      'datedob'
    );
  }
}
