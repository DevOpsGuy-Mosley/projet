import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit, TrackByFunction } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MARITAL_STATUS } from "&app/agent-modules/constants";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { ProductsService } from "&app/agent-modules/services/products.service";
import { debounceTime, Subject, takeUntil } from "rxjs";
import { customerStatus } from "&app/@core/utils/status";
import { Status } from "&app/@shares";
import { ProductsItem } from "&app/agent-modules/models/products.model";
import { IndividualConfig, ToastrService } from "ngx-toastr";
import { filterProducts } from "&app/@core/utils/filter-products";
import { getDateFormatString } from "&app/@core/utils/format-date";
import { AddleadInfo, AddleadResp } from "&app/agent-modules/models";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { MatDialogRef } from "@angular/material/dialog";
import { PATH_LEAD } from "&app/@core/utils";
import { Router } from "@angular/router";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { HttpErrorResponse } from "@angular/common/http";

@Component({
  selector: "app-leads-addlead",
  templateUrl: "./leads-addlead.component.html",
  styleUrls: ["./leads-addlead.component.scss"],
  providers: [DatePipe, ValidateDateOfBirthService],
})
export class LeadsAddleadComponent implements OnInit {
  productsList: ProductsItem[] = [];
  unsubscribe = new Subject();

  maritalStatus: string[] = MARITAL_STATUS;
  otherinsurerselection: string;
  addleadInfo: AddleadInfo = {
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

  leadAddForm: FormGroup;
  hideRequired = true;
  isSubmitedLoading = false;
  leadsStatus = customerStatus;
  getDateFormatString = getDateFormatString;

  constructor(
    private datepipe: DatePipe,
    private CustomerService: CustomerServiceService,
    private dateAdapter: DateAdapter<Date>,
    public dialogRef: MatDialogRef<unknown>,
    private formBuilder: FormBuilder,
    private leadsservice: LeadsserviceService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    private productsService: ProductsService,
    private toastr: ToastrService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
    private router: Router,
    private commonToasterService: CommonToasterService,
  ) {
    this.handleLeadAddForm();
    this.dateAdapter.setLocale("en-GB");
  }

  ngOnInit() {
    this.getProducts();
    this._locale = "fr";
    this._adapter.setLocale(this._locale);
    this.handledFormChange();
  }

  handledFormChange() {
    const emailControl = this.leadAddForm.get("txtmail");

    emailControl.valueChanges.pipe(debounceTime(300)).subscribe((value) => {
      if (value !== "") {
        emailControl.setValidators([Validators.required, Validators.email]);
      } else {
        emailControl.clearValidators();
      }

      emailControl.updateValueAndValidity({ onlySelf: true });
    });
  }

  handleStatusTrackBy: TrackByFunction<{ label: string; value: string }> = (
    _,
    status,
  ) => status.value;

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

  onCancel() {
    this.router.navigate([PATH_LEAD.list]);
  }

  trackMaritalStatus(index: number) {
    return index;
  }

  leadTrackBy(index: number) {
    return index;
  }

  otherInsurerSelection(value: string) {
    this.otherinsurerselection = value;
  }

  btnAddLead() {
    this.isSubmitedLoading = true;
    const valueTxtMonthBudget =
      this.leadAddForm.value.txtMonthBudget.trim() ?? "0";

    const monthBudget = valueTxtMonthBudget !== "" ? valueTxtMonthBudget : "0";

    const txtMonthBudget = parseFloat(monthBudget.replace(",", "."));

    const dateNextContact: Date = this.leadAddForm.value.dateNextContact;
    this.addleadInfo.dateforContact =
      this.datepipe.transform(dateNextContact, "dd-MM-yyyy") || "";

    const dateNextRenewal: Date = this.leadAddForm.value.dateNextRenewal;
    this.addleadInfo.nextRenewal =
      this.datepipe.transform(dateNextRenewal, "dd-MM-yyyy") || "";

    const dateFirstContact: Date = this.leadAddForm.value.dateFirstContact;
    this.addleadInfo.firstContactDate =
      this.datepipe.transform(dateFirstContact, "dd-MM-yyyy") || "";

    const birthDate: Date = this.leadAddForm.value.datedob;
    this.addleadInfo.dOB =
      this.datepipe.transform(birthDate, "dd-MM-yyyy") || "";

    const dateLastRenewal: Date = this.leadAddForm.value.dateLastRenewal;
    this.addleadInfo.lastRecallDate =
      this.datepipe.transform(dateLastRenewal, "dd-MM-yyyy") || "";
    this.addleadInfo.firstName = this.leadAddForm.value.txtFirstName;
    this.addleadInfo.lastName = this.leadAddForm.value.txtLastName;
    this.addleadInfo.phoneNumber = this.leadAddForm.value.txtPhoneNo;
    this.addleadInfo.emailID = this.leadAddForm.value.txtmail;
    this.addleadInfo.timeforContact = this.leadAddForm.value.timeContact;
    this.addleadInfo.status = this.leadAddForm.value.ddnStatus;
    this.addleadInfo.comments = this.leadAddForm.value.txtComent;
    this.addleadInfo.languagePreference = "";
    this.addleadInfo.leadID = "";
    this.addleadInfo.sex = this.leadAddForm.value.ddnGender;
    this.addleadInfo.title = "";

    this.addleadInfo.profession = this.leadAddForm.value.txtProfession;
    this.addleadInfo.companyName = this.leadAddForm.value.txtCompany;
    this.addleadInfo.maritalStatus = this.leadAddForm.value.ddnMaritalStatus;
    this.addleadInfo.numberChildrenCharge =
      this.leadAddForm.value.txtNoOfChildren.toString();
    this.addleadInfo.estimatedMonthlyBudget = txtMonthBudget.toString();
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
      this.datepipe.transform(this.leadAddForm.value.datedob, "yyyy-MM-dd") ??
      "";
    this.CustomerService.setDob(dob);
    console.log("this.addleadInfo.emailID", this.addleadInfo.emailID);

    if (this.addleadInfo.emailID !== "") {
      this.checkCustomerEmailValidators(this.addleadInfo.emailID);
    } else {
      this.addleadInfo.emailID = `${this.leadAddForm.value.txtPhoneNo}@noreplySACI.com`;
      this.handleCreateLeads();
    }
  }

  checkCustomerEmailValidators(email: string): void {
    this.leadsservice.uniqueEmailValidators(email).subscribe({
      next: () => {
        this.isSubmitedLoading = false;
        this.handleCreateLeads();
      },
      error: () => {
        this.isSubmitedLoading = false;
        if (!this.leadAddForm.value.txtmail) {
          this.handleclaimRequestErrors(
            "lead_create_email_exist",
            "Information ! ",
          );
        }
      },
    });
  }

  handleclaimRequestErrors(messageKey: string, title: string): void {
    this.commonToasterService.showToast({
      messageKey: messageKey,
      title: title,
      type: "warning",
    });
  }

  handleCreateLeads() {
    this.leadsservice.addLeads(this.addleadInfo).subscribe({
      next: (data: any) => {
        this.addleadResp = data;
        this.isSubmitedLoading = false;

        if (this.addleadResp.apistatus) {
          this.leadsservice.setLeadsData(this.addleadResp);
          this.onCancel();
        }
      },
      error: (error: HttpErrorResponse) => {
        this.isSubmitedLoading = false;
        console.error("AddLeads error", error);
        this.handleclaimRequestErrors(
          "lead_create_phone_no_exist",
          "errors_lead_create_phone_no_exist_title",
        );
        const errorMessage = error?.error?.message || "Unknown error occurred";

        if (error?.status === 404) {
          const timeIc = {
            timeOut: 5000,
            closeButton: true,
          } as IndividualConfig;

          this.toastr.show(
            errorMessage,
            `Erreur: ${error.status}`,
            timeIc,
            "toast-warning",
          );
        }
      },
    });
  }

  get emailErrors() {
    const field = this.leadAddForm.get("txtmail");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "email_required";
      } else if (field.errors?.["email"]) {
        return "emailvalide_warning";
      } else if (field.errors["uniqueEmail"]) {
        return "email_in_use";
      } else if (field.errors["backend"]) {
        return field.errors["backend"];
      }
    }
    return;
  }

  handleLeadAddForm() {
    this.leadAddForm = this.formBuilder.group({
      txtFirstName: ["", Validators.required],
      txtLastName: ["", Validators.required],
      txtPhoneNo: ["", Validators.required],
      ddnGender: ["", Validators.required],
      txtmail: [
        "",
        // {
        //   validators: [Validators.required, Validators.email],
        //   asyncValidators: [
        //     this.emailValidatorsService.validate.bind(
        //       this.emailValidatorsService,
        //     ),
        //   ],
        //   updateOn: "blur",
        // },
      ],
      txtProfession: [""],
      txtCompany: [""],
      ddnMaritalStatus: [""],
      txtNoOfChildren: ["0"],
      txtMonthBudget: ["0"],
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
      ddnStatus: [Status.WAINTING],
      dateNextContact: ["", Validators.required],
      datedob: [""],
      txtComent: [""],
    });
  }

  handleAgeValidations(dateOfBirth: Date) {
    this.validateDateOfBirthService.handleAgeValidations(
      dateOfBirth,
      this.leadAddForm,
      "datedob",
    );
  }
}
