import { Component, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";

import { QuoteMngquoteBuyAutoDrvrinfoComponent } from "../quote-mngquote-buy-auto-drvrinfo/quote-mngquote-buy-auto-drvrinfo.component";
import { QuoteMngquoteBuyAutoOwnerinfoComponent } from "../quote-mngquote-buy-auto-ownerinfo/quote-mngquote-buy-auto-ownerinfo.component";
import { QuoteMngquoteBuyAutoPaysummaryComponent } from "../quote-mngquote-buy-auto-paysummary/quote-mngquote-buy-auto-paysummary.component";
import { QuoteMngquoteBuyAutoSummaryComponent } from "../quote-mngquote-buy-auto-summary/quote-mngquote-buy-auto-summary.component";
import { QuoteMngquoteBuyAutoVhclinfoComponent } from "../quote-mngquote-buy-auto-vhclinfo/quote-mngquote-buy-auto-vhclinfo.component";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { DatePipe } from "@angular/common";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";
import {
  CustomerDetailsByIdDiapazonData,
  CustomerDetailsByIdDiapazonResp,
  CustomerDS,
  CustomerReq,
  CustomerResp,
  ProductCode,
  ViewAutoQuoteResp,
  ViewLifeQuotesReq,
  ViewMotorcycleQuoteResp,
} from "&app/agent-modules/models";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { Subject, take, takeUntil } from "rxjs";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { ActivatedRoute, Router } from "@angular/router";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { PATH_QUOTES } from "&app/@core/utils";

import { formatMount } from "&app/@core/utils/formatMount";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";

@Component({
  selector: "app-quote-mngquote-buystpr-auto",
  templateUrl: "./quote-mngquote-buystpr-auto.component.html",
  styleUrls: ["./quote-mngquote-buystpr-auto.component.scss"],
})
export class QuoteMngquoteBuystprAutoComponent implements OnInit {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();

  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(QuoteMngquoteBuyAutoOwnerinfoComponent)
  childQuoteMngquoteBuyAutoOwnerinfoComponent: QuoteMngquoteBuyAutoOwnerinfoComponent;
  @ViewChild(QuoteMngquoteBuyAutoVhclinfoComponent)
  childQuoteMngquoteBuyAutoVhclinfoComponent: QuoteMngquoteBuyAutoVhclinfoComponent;
  @ViewChild(QuoteMngquoteBuyAutoDrvrinfoComponent)
  childQuoteMngquoteBuyAutoDrvrinfoComponent: QuoteMngquoteBuyAutoDrvrinfoComponent;
  @ViewChild(QuoteMngquoteBuyAutoSummaryComponent)
  childQuoteMngquoteBuyAutoSummaryComponent: QuoteMngquoteBuyAutoSummaryComponent;
  @ViewChild(QuoteMngquoteBuyAutoPaysummaryComponent)
  childQuoteMngquoteBuyAutoPaysummaryComponent: QuoteMngquoteBuyAutoPaysummaryComponent;

  checkaccpt = false;
  date: Date;
  quoteAutoSteperForms: FormGroup;
  agentDtls: UserModule;
  viewAutoQuoteResp: ViewAutoQuoteResp;
  viewMotorcycleQuoteResp: ViewMotorcycleQuoteResp;
  quoteSelectedId = "";
  customerId = "";
  customerdetails: CustomerDS;
  customerDetailsByIdDiapazon: CustomerDetailsByIdDiapazonData;
  customerReq: CustomerReq = { customerId: 0 };
  customerResp: CustomerResp;
  productCode = "";

  constructor(
    private fb: FormBuilder,
    private datepipe: DatePipe,
    private userService: UserService,
    private quoteservice: QuoteServiceService,
    private route: ActivatedRoute,
    private customerservice: CustomerServiceService,
    private basicLoaderService: BasicLoaderService,
    private router: Router,
    private commonToasterService: CommonToasterService,
  ) {
    this.handleQuoteAutoForms();
  }

  ngOnInit() {
    this.getQueryParams();
    this.agentDtls = this.userService.getUserInfos();
    this.handleQuoteAutoForms();
    this.getCustomerDetail();
    this.date = new Date();
  }

  getQueryParams() {
    this.quoteSelectedId = this.route.snapshot.paramMap.get("quoteId") ?? "";

    this.route.queryParams.subscribe((params) => {
      this.customerId = params.customerId;
      this.productCode = params.productCode;
      this.customerReq.customerId = Number(this.customerId);
    });
  }

  getCustomerDetail() {
    this.basicLoaderService.handleBundleLoading(true);
    this.customerservice
      .getCustomerDetails(this.customerReq)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data: CustomerResp) => {
          if (data.apistatus) {
            this.customerResp = data;
            this.customerdetails = this.customerResp.customerdetails;

            if (this.customerdetails.diapazonID === "0") {
              this.router.navigate([PATH_QUOTES.manageQuotes]);
              this.handleclaimRequestErrors();
            } else {
              this.getCustomerDetailsByIdDiapazon(
                this.customerdetails.diapazonID,
              );
              const lifeQuoteReq = {
                customerEmail: this.customerdetails.emailId,
                customerid: this.customerId,
                quoteid: this.quoteSelectedId,
              };

              const isAutoProduct =
                this.productCode === ProductCode.AZ_ASSUR_MOTOR.toString();

              if (isAutoProduct) {
                this.motorQuoteView(lifeQuoteReq);
              } else {
                this.autoQuoteView(lifeQuoteReq);
              }
            }
          }
        },
        error: () => {
          this.router.navigate([PATH_QUOTES.manageQuotes]);
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  handleclaimRequestErrors() {
    this.commonToasterService.showToast({
      messageKey: "customer_information_message_incomplete",
      title: "Erreur ! ",
      type: "warning",
    });
  }

  getCustomerDetailsByIdDiapazon(diapazonId: string) {
    this.customerservice
      .getCustomerDetailsByIdDiapazon({ diapazonId: diapazonId })
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe({
        next: (customerDetails: CustomerDetailsByIdDiapazonResp) => {
          this.customerDetailsByIdDiapazon = customerDetails.data;
        },
        error: () => {},
      });
  }

  autoQuoteView(lifeQuoteReq: ViewLifeQuotesReq) {
    this.quoteservice
      .AutoQuoteView(lifeQuoteReq)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data) => {
          this.basicLoaderService.handleBundleLoading(false);
          this.viewAutoQuoteResp = data;
          this.quoteAutoSteperForms?.get("autopaySummaryForms")?.patchValue({
            paymntFormControl: this.date,
            offernameFormControl: sessionStorage.getItem("pdtname") || "",
            memfeeFormControl: 0,
            agencycodeFormControl: this.agentDtls.codedp,
            amtFormControl:
              formatMount(this.viewAutoQuoteResp?.totalPayPremium) ?? 0,
            totamtFormControl:
              formatMount(this.viewAutoQuoteResp?.totalPayPremium) ?? 0,
          });
        },
        error: () => {
          this.router.navigate([PATH_QUOTES.manageQuotes]);
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  motorQuoteView(lifeQuoteReq: ViewLifeQuotesReq) {
    this.quoteservice
      .MotorQuoteView(lifeQuoteReq)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data) => {
          this.basicLoaderService.handleBundleLoading(false);
          this.viewMotorcycleQuoteResp = data;
          this.quoteAutoSteperForms?.get("autopaySummaryForms")?.patchValue({
            paymntFormControl: this.date,
            offernameFormControl: sessionStorage.getItem("pdtname") || "",
            memfeeFormControl: 0,
            agencycodeFormControl: this.agentDtls.codedp,
            amtFormControl:
              formatMount(data.saveMotorcycleQutationIbj.totalPayPremium) ?? 0,
            totamtFormControl:
              formatMount(data.saveMotorcycleQutationIbj.totalPayPremium) ?? 0,
          });
        },
        error: () => {
          this.router.navigate([PATH_QUOTES.manageQuotes]);
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  stepperIndexChange(event: number) {
    setTimeout(() => {
      this.myStepper.selectedIndex = event;
    }, 1);
  }

  Checkaccept(event: boolean) {
    this.checkaccpt = event;
  }

  handleUpdateSummaryForms() {
    const {
      agentInfoForms,
      ownerInfoForms,
      vehicleInfoForms,
      driverInfoForms,
    } = this.quoteAutoSteperForms.value;

    if (driverInfoForms.isUsualdriver) {
      const dateOfObtenir: string = driverInfoForms.txtDateofobtainingyes;
      const dateobtainingyes =
        this.datepipe.transform(dateOfObtenir, "yyyy-MM-dd") || "";

      this.quoteAutoSteperForms.get("autoSummaryForms")?.patchValue({
        agentFormControl: agentInfoForms.txtAgentcode,

        txtAddress: ownerInfoForms.txtAddress,
        txtCity: ownerInfoForms.txtCity,

        ddnMake: vehicleInfoForms.ddnMake,
        txtModel: vehicleInfoForms.txtModel,
        txtRegistrationno: vehicleInfoForms.txtRegistrationno,
        txtChassisno: vehicleInfoForms.txtChassisno,
        ddnCertificateProof: vehicleInfoForms.ddnCertificateProof,
        fileName: vehicleInfoForms.fileUpload?.name,

        ddnCategoryyes: driverInfoForms.ddnCategoryyes,
        txtNumberyes: driverInfoForms.ddnCategoryyes,
        txtDateofobtainingyes: dateobtainingyes,
        ddnPlaceofobtainingyes: driverInfoForms.ddnPlaceofobtainingyes,
        fileNameGreyCard: driverInfoForms.fileNameGreyCard?.name,
      });
    } else if (!driverInfoForms.isUsualdriver) {
      const dateno: string = driverInfoForms.txtDateofobtainingno;
      const dateobtainingno =
        this.datepipe.transform(dateno, "yyyy-MM-dd") || "";

      this.quoteAutoSteperForms.get("autoSummaryForms")?.patchValue({
        agentFormControl: agentInfoForms.txtAgentcode,

        txtAddress: ownerInfoForms.txtAddress,
        txtCity: ownerInfoForms.txtCity,

        ddnMake: vehicleInfoForms.ddnMake,
        txtModel: vehicleInfoForms.txtModel,
        txtRegistrationno: vehicleInfoForms.txtRegistrationno,
        txtChassisno: vehicleInfoForms.txtChassisno,
        ddnCertificateProof: vehicleInfoForms.ddnCertificateProof,
        fileName: vehicleInfoForms.fileUpload?.name,

        ddnTitle: driverInfoForms.ddnTitle,
        txtLastname: driverInfoForms.txtLastname,
        txtFirstname: driverInfoForms.txtFirstname,
        txtContact: driverInfoForms.txtContact,
        ddnCategoryno: driverInfoForms.ddnCategoryno,
        txtNumberno: driverInfoForms.txtNumberno,
        txtDateofobtainingno: dateobtainingno,
        ddnPlaceofobtainingno: driverInfoForms.ddnPlaceofobtainingno,
        fileNameGreyCard: driverInfoForms.fileNameGreyCard?.name,
        sign: "",
      });
    }
  }

  handleQuoteAutoForms() {
    this.quoteAutoSteperForms = this.fb.group({
      agentInfoForms: this.fb.group({
        txtAgentcode: [""],
      }),

      ownerInfoForms: this.fb.group({
        txtAddress: ["", Validators.required],
        txtCity: ["", Validators.required],
      }),

      vehicleInfoForms: this.fb.group({
        ddnMake: [""],
        txtModel: ["", Validators.required],
        txtRegistrationno: ["", Validators.required],
        txtChassisno: ["", [Validators.required]],
        ddnCertificateProof: ["", Validators.required],
        certificateProofUpload: [""],
        fileUpload: [[]],
      }),

      driverInfoForms: this.fb.group({
        licenseCategory: ["", Validators.required],
        licenseNumber: ["", Validators.required],
        dateObtained: ["", Validators.required],
        obtainedPlace: ["", Validators.required],
        fileNameGreyCard: [[], [Validators.required]],
        ddnTitle: [""],
        txtLastname: [""],
        txtFirstname: [""],
        txtContact: [""],
        isUsualdriver: [true],
      }),

      autoSummaryForms: this.fb.group({
        effdateFormControl: [""],
        agentFormControl: [""],
        txtAddress: [""],
        txtCity: [""],
        ddnMake: [""],
        txtModel: [""],
        txtRegistrationno: [""],
        txtChassisno: [""],
        ddnCertificateProof: [""],
        fileName: [""],
        ddnCategoryyes: [""],
        txtNumberyes: [""],
        txtDateofobtainingyes: [""],
        ddnPlaceofobtainingyes: [""],
        ddnTitle: [""],
        txtLastname: [""],
        txtFirstname: [""],
        txtContact: [""],
        ddnCategoryno: [""],
        txtNumberno: [""],
        txtDateofobtainingno: [""],
        ddnPlaceofobtainingno: [""],
        fileNameGreyCard: [""],
        accptFormControl: ["", Validators.required],
        chkAcceptCorrectInfo: ["", Validators.required],
        sign: [""],
      }),

      autopaySummaryForms: this.fb.group({
        offernameFormControl: [""],
        amtFormControl: [""],
        memfeeFormControl: [""],
        totamtFormControl: [""],
        agencycodeFormControl: [""],
        reeciptidFormControl: [""],
        paymntFormControl: ["", Validators.required],
        paymentmethodFormControl: ["MP001", Validators.required],
        phoneNoFormControl: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
      }),
    });
  }
}
