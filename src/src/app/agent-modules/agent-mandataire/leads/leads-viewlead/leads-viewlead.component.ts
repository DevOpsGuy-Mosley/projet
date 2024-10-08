import { DatePipe } from "@angular/common";
import {
  Component,
  Inject,
  OnDestroy,
  OnInit,
  TrackByFunction,
} from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { LeadsOtpPopupComponent } from "../leads-otp-popup/leads-otp-popup.component";
import { CommonService } from "&app/agent-modules/commonutilservices/common.service";
import {
  AddleadInfo,
  AddleadResp,
  GetAllLeadResp,
  LeadsModels,
  leadSendOtpInfo,
  leadSendOtpresp,
} from "&app/agent-modules/models/LeadsDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { PATH_QUOTES, TranslationService } from "&app/@core/utils";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { ProductsService } from "&app/agent-modules/services/products.service";
import { Subject, takeUntil } from "rxjs";
import { CountryModel } from "&app/agent-modules/models/country.model";
import { customerStatus } from "&app/@core/utils/status";
import { ProductsItem } from "&app/agent-modules/models/products.model";
import { CustomerShareService } from "&app/@shares";
import { Router } from "@angular/router";
import { filterProducts } from "&app/@core/utils/filter-products";
import {
  dateFormatSlashTodash,
  getDateFormatString,
} from "&app/@core/utils/format-date";

@Component({
  selector: "app-leads-viewlead",
  templateUrl: "./leads-viewlead.component.html",
  styleUrls: ["./leads-viewlead.component.scss"],
  providers: [DatePipe, ValidateDateOfBirthService, TranslationService],
})
export class LeadsViewleadComponent implements OnInit, OnDestroy {
  unsubscribe = new Subject();

  leadsStatus = customerStatus;

  updateleadInfo: AddleadInfo = {
    leadID: "",
    lastName: "",
    firstName: "",
    phoneNumber: "",
    emailID: "",
    title: "",
    dOB: "",
    sex: "",
    languagePreference: "",
    dateforContact: "",
    timeforContact: "",
    status: "",
    productInterested: "",
    comments: "",
    profession: "",
    companyName: "",
    maritalStatus: "",
    numberChildrenCharge: "",
    estimatedMonthlyBudget: "",
    property: "",
    otherInsurer: "",
    nameOtherInsurer: "",
    productOtherInsurer: "",
    nextRenewal: "",
    productInterested1: "",
    productInterested2: "",
    productInterested3: "",
    firstContactDate: "",
    lastRecallDate: "",
  };
  addleadResp: AddleadResp;
  getAllLeadResp: GetAllLeadResp;
  addleadInfo: AddleadInfo[] = [];
  leadsList: LeadsModels[] = [];
  leadsAllnewList: LeadsModels[] = [];

  idlead: string;
  hideRequired = true;
  otherinsurerselection: string;
  isSubmitedLoading = false;
  isSubmitedQuoteCreationLoading = false;

  leadUpdateForm: FormGroup;

  dateofContact = "";
  leadSendOtpInfoReq: leadSendOtpInfo = {
    leadID: "",
    phoneNumber: "",
  };
  leadSendOtpResp: leadSendOtpresp;

  productsList: ProductsItem[] = [];
  countries: CountryModel[] = [];
  getDateFormatString = getDateFormatString;
  constructor(
    private formBuilder: FormBuilder,
    private commonService: CommonService,
    public dialogRef: MatDialogRef<unknown>,
    private leadsservice: LeadsserviceService,
    private CustomerService: CustomerServiceService,
    public datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
    private dialog: MatDialog,
    private translationService: TranslationService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    private productsService: ProductsService,
    private customerShareService: CustomerShareService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
    private router: Router,
  ) {
    this.handleLeadUpdateForm();
    this.dateAdapter.setLocale("en-GB");
  }

  ngOnInit() {
    this.translationService.handleTranslation();
    this.idlead = this.leadsservice.getLeadID();
    this.getAllLeadResp = this.leadsservice.getAllLeadsData();
    this.leadsList = this.getAllLeadResp?.leadDetailslist;
    this.leadsAllnewList = this.leadsList;

    this.handleInitialFormData();

    this.getProducts();
    this._locale = "fr";
    this._adapter.setLocale(this._locale);
  }

  getProducts() {
    this.productsService
      .getProductsByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((products) => {
        const { funeral, saving } = products.directProducts;
        const productsValues = [...funeral, ...saving];
        this.productsList = productsValues.filter((data) =>
          filterProducts(data.productKey),
        );
      });
  }

  productListTrackBy(index: number) {
    return index;
  }

  handleStatusTrackBy: TrackByFunction<{ label: string; value: string }> = (
    _,
    status,
  ) => status.value;

  handleInitialFormData() {
    this.leadsAllnewList?.forEach((element) => {
      if (element.leadID === this.idlead) {
        const datetime = dateFormatSlashTodash(
          element.dateforContact,
          this.datepipe,
        );

        const dateofBirth = this.commonService.stringToDate(
          element.dob,
          "dd-MM-yyyy",
          "-",
        );

        const datetimenextRenewal = this.commonService.stringToDate(
          element.nextRenewal,
          "dd-MM-yyyy",
          "-",
        );
        const datetimefirstContactDate = this.commonService.stringToDate(
          element.firstContactDate,
          "dd-MM-yyyy",
          "-",
        );
        const datetimelastRecallDate = this.commonService.stringToDate(
          element.lastRecallDate,
          "dd-MM-yyyy",
          "-",
        );

        this.CustomerService.getDob();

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

  otherInsurerSelection(value: string) {
    this.otherinsurerselection = value;
  }

  handleCreateQuote() {
    this.isSubmitedQuoteCreationLoading = true;
    const customerData = {
      firstName: this.leadUpdateForm.value.txtFirstName,
      lastName: this.leadUpdateForm.value.txtLastName,
      phoneNumber: this.leadUpdateForm.value.txtPhoneNo,
      emailID: this.leadUpdateForm.value.txtmail,
      dateofBirth: this.leadUpdateForm.value.datedob,
      gender: this.leadUpdateForm.value.ddnGender,
    };

    this.leadsservice.setLeadID(this.idlead);
    this.leadsservice.setphoneno(this.leadUpdateForm.value.txtPhoneNo);
    this.leadsservice.setemail(this.leadUpdateForm.value.txtmail);
    this.leadSendOtpInfoReq.leadID = this.idlead;
    this.leadSendOtpInfoReq.phoneNumber = this.leadUpdateForm.value.txtPhoneNo;

    this.customerShareService.setCustomer(customerData);
    this.dialogRef.close(LeadsOtpPopupComponent);
    this.router.navigate([PATH_QUOTES.getQuote]);

    // this.leadsservice.SendLeadMobileOtp(this.leadSendOtpInfoReq).subscribe({
    //   next: async (data) => {
    //     this.leadSendOtpResp = data;
    //     this.isSubmitedQuoteCreationLoading = false;
    //     if (this.leadSendOtpResp.apistatus) {
    //       this.dialog.open(LeadsOtpPopupComponent, {
    //         data: customerData,
    //         disableClose: true,
    //       });
    //       this.dialogRef.close(LeadsViewleadComponent);
    //     }
    //   },
    //   error: () => {
    //     this.isSubmitedQuoteCreationLoading = false;
    //   },
    // });
  }

  handleUpdateLead() {
    this.isSubmitedLoading = true;
    const contractDate: Date = this.leadUpdateForm.value.dateNextContact;
    this.updateleadInfo.dateforContact =
      this.datepipe.transform(contractDate, "dd-MM-yyyy") || "";

    const firstcontactdate: Date = this.leadUpdateForm.value.dateFirstContact;
    this.updateleadInfo.firstContactDate =
      this.datepipe.transform(firstcontactdate, "dd-MM-yyyy") || "";

    const lastrecalldate: Date = this.leadUpdateForm.value.dateLastRenewal;
    this.updateleadInfo.lastRecallDate =
      this.datepipe.transform(lastrecalldate, "dd-MM-yyyy") || "";

    const birthDate: Date = this.leadUpdateForm.value.datedob;
    this.updateleadInfo.dOB =
      this.datepipe.transform(birthDate, "dd-MM-yyyy") || "";

    if (this.otherinsurerselection === "Yes") {
      const nextrenewal: Date = this.leadUpdateForm.value.dateNextRenewal;
      this.updateleadInfo.nextRenewal =
        this.datepipe.transform(nextrenewal, "dd-MM-yyyy") || "";

      this.updateleadInfo.nameOtherInsurer =
        this.leadUpdateForm.value.txtNameOtherInsurer;
      this.updateleadInfo.productOtherInsurer =
        this.leadUpdateForm.value.ddnProductOtherInsurer;
    } else {
      this.updateleadInfo.nextRenewal = "";
    }

    this.updateleadInfo.leadID = this.leadsservice.getLeadID();

    const valueTxtMonthBudget =
      this.leadUpdateForm.value.txtMonthBudget.trim() ?? "0";

    const monthBudget = valueTxtMonthBudget !== "" ? valueTxtMonthBudget : "0";

    const txtMonthBudget = parseFloat(monthBudget.replace(",", "."));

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
    this.updateleadInfo.estimatedMonthlyBudget = txtMonthBudget.toString();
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
    this.updateleadInfo.languagePreference = "";
    this.updateleadInfo.title = "";

    this.leadsservice.UpdateLeads(this.updateleadInfo).subscribe({
      next: (data) => {
        this.addleadResp = data;
        this.isSubmitedLoading = false;
        if (this.addleadResp.apistatus) {
          this.dialogRef.close(true);
        }
      },
      error: () => {
        this.isSubmitedLoading = false;
      },
    });
  }

  cancel() {
    this.dialogRef.close(false);
  }

  get emailErrors() {
    const field = this.leadUpdateForm.get("txtmail");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "email_required";
      } else if (field.errors?.["email"]) {
        return "emailvalide_warning";
      }
    }
    return;
  }

  handleLeadUpdateForm() {
    this.leadUpdateForm = this.formBuilder.group({
      txtFirstName: ["", Validators.required],
      txtLastName: ["", Validators.required],
      txtPhoneNo: ["", Validators.required],
      ddnGender: ["", Validators.required],
      txtmail: ["", [Validators.required, Validators.email]],
      txtProfession: [""],
      txtCompany: [""],
      ddnMaritalStatus: [""],
      txtNoOfChildren: [""],
      txtMonthBudget: [""],
      txtProperty: [""],
      txtOtherInsurer: [""],
      txtNameOtherInsurer: [""],
      ddnProductOtherInsurer: [""],
      dateNextRenewal: [""],
      ddnProduct1: [""],
      ddnProduct2: [""],
      ddnProduct3: [""],
      dateFirstContact: ["", Validators.required],
      dateLastRenewal: ["", Validators.required],
      timeContact: [""],
      ddnStatus: [""],
      dateNextContact: [""],
      datedob: [""],
      txtComent: [""],
    });
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
