import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialog } from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import { CstmzoneCstmpayatagentOtpComponent } from "../cstmzone-cstmpayatagent-otp/cstmzone-cstmpayatagent-otp.component";
import { CstmzoneCstmpayatagentSuccessmsgComponent } from "../cstmzone-cstmpayatagent-successmsg/cstmzone-cstmpayatagent-successmsg.component";

import { SubscriptionServiceService } from "&app/agent-modules/services/subscription-service.service";
import {
  CheckAgencyPolicyReq,
  CheckAgencyPolicyResp,
  PaymentUpdateAgencyReq,
  PaymentUpdateAgencyResp,
} from "&app/agent-modules/models/subscriptionDS";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { TranslationService } from "&app/@core/utils";

@Component({
  selector: "app-cstmzone-cstmpayatagent",
  templateUrl: "./cstmzone-cstmpayatagent.component.html",
  styleUrls: ["./cstmzone-cstmpayatagent.component.scss"],
  providers: [MessageService],
})
export class CstmzoneCstmpayatagentComponent implements OnInit {
  proceeddisable = false;
  checkAgencyPolicyReq: CheckAgencyPolicyReq = {
    agentID: 0,
    contractNumber: "",
  };
  checkAgencyPolicyResp: CheckAgencyPolicyResp;
  paymentUpdateAgencyReq: PaymentUpdateAgencyReq = {
    codeAgency: "",
    reciptID: "",
    methodePayment: "",
    checkAgencyPolicyRespobj: new CheckAgencyPolicyResp(),
    date: "",
  };
  agentDetails: UserModule;
  paymentUpdateAgencyResp: PaymentUpdateAgencyResp;

  hideform = false;
  amount = "";
  hideRequired = true;
  hcontracNoValid = true;
  MembershipFees = 0;
  TotalAmount = 0;

  myFormCstmPayAtAgent: FormGroup;

  CheckAgencyPolicyResp: CheckAgencyPolicyResp;

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialog,
    private subscriptionServiceService: SubscriptionServiceService,
    private messageService: MessageService,
    private datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
    private userService: UserService,
    private _adapter: DateAdapter<any>,
    private translationService: TranslationService,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleFormCstmPayAtAgent();
    this.dateAdapter.setLocale("en-GB");
    translateCalendar(this._locale, this._adapter);
    this.translationService.handleTranslation();
  }

  ngOnInit(): void {
    this.agentDetails = this.userService.getUserInfos();

    this.myFormCstmPayAtAgent.patchValue({
      // agencycodeFormControl: this.agentDetails.codeAgency,
    });
  }

  async btnProceed() {
    this.proceeddisable = true;
    this.paymentUpdateAgencyReq.checkAgencyPolicyRespobj =
      this.checkAgencyPolicyResp;
    // this.paymentUpdateAgencyReq.codeAgency = this.agentDetails.codeAgency;
    this.paymentUpdateAgencyReq.reciptID =
      this.myFormCstmPayAtAgent.value.receiptidFormControl;
    this.paymentUpdateAgencyReq.methodePayment =
      this.myFormCstmPayAtAgent.value.paymentmethodFormControl;

    const date: Date = this.myFormCstmPayAtAgent.value.dateofpaymentFormControl;
    this.paymentUpdateAgencyReq.date =
      this.datepipe.transform(date, "yyyy-MM-dd") || "";

    (
      await this.subscriptionServiceService.ContractPaidAgencyPayment(
        this.paymentUpdateAgencyReq,
      )
    ).subscribe(
      async (data: PaymentUpdateAgencyResp) => {
        this.paymentUpdateAgencyResp = data;
        if (this.paymentUpdateAgencyResp.apiStatus) {
          this.subscriptionServiceService.paymentUpdateAgencyResp =
            this.paymentUpdateAgencyResp;
          this.hideform = false;
          sessionStorage.setItem(
            "PaidPolicyNumber",
            JSON.stringify(this.paymentUpdateAgencyResp.policyNumber),
          );
          this.dialog.open(CstmzoneCstmpayatagentSuccessmsgComponent);
        }
      },
      () => {
        this.showTopCenter(
          "error",
          "Error",
          "Impossible de mettre à jour les détails de paiement",
        );
      },
    );
  }

  searchInput = new FormControl("", [Validators.required]);

  async btnSearch(value: string) {
    this.myFormCstmPayAtAgent.reset();

    this.myFormCstmPayAtAgent.patchValue({
      // agencycodeFormControl: this.agentDetails.codeAgency,
    });

    this.checkAgencyPolicyReq.agentID = 0;
    this.checkAgencyPolicyReq.contractNumber = value;

    (
      await this.subscriptionServiceService.CheckingContractPaidAgency(
        this.checkAgencyPolicyReq,
      )
    ).subscribe(
      async (data: CheckAgencyPolicyResp) => {
        this.checkAgencyPolicyResp = data;

        if (this.checkAgencyPolicyResp.apiStatus) {
          this.subscriptionServiceService.checkAgencyPolicyResp =
            this.checkAgencyPolicyResp;
          sessionStorage.setItem(
            "ProductName",
            JSON.stringify(this.checkAgencyPolicyResp.productName),
          );
          const dialogRef = this.dialog.open(
            CstmzoneCstmpayatagentOtpComponent,
          );
          dialogRef.afterClosed().subscribe(() => {
            console.log(this.checkAgencyPolicyResp);
            this.hideform = this.subscriptionServiceService.otpValidated;
            if (this.subscriptionServiceService.otpValidated) {
              if (
                this.checkAgencyPolicyResp.typeProduit === "SAVING" ||
                this.checkAgencyPolicyResp.typeProduit === "SAVING"
              ) {
                this.MembershipFees = 10000;
              }
              this.amount = this.checkAgencyPolicyResp.primePayer.toString();
              this.TotalAmount =
                this.checkAgencyPolicyResp.primePayer + this.MembershipFees;

              if (this.checkAgencyPolicyResp.dedlineDate) {
                this.myFormCstmPayAtAgent.patchValue({
                  deadlinedateFormControl: this.datepipe.transform(
                    this.checkAgencyPolicyResp.dedlineDate,
                    "dd-MM-yyyy",
                  ),
                });
              }

              if (this.checkAgencyPolicyResp.effectiveDate) {
                this.myFormCstmPayAtAgent.patchValue({
                  effectivedateFormControl: this.datepipe.transform(
                    this.checkAgencyPolicyResp.effectiveDate,
                    "dd-MM-yyyy",
                  ),
                });
              }

              if (this.checkAgencyPolicyResp.productName === "TIERS SIMPLES") {
                this.myFormCstmPayAtAgent.patchValue({
                  productnameFormControl: "AUTO/MOTO",
                });
              } else {
                this.myFormCstmPayAtAgent.patchValue({
                  productnameFormControl:
                    this.checkAgencyPolicyResp.productName,
                });
              }

              this.myFormCstmPayAtAgent.patchValue({
                customernameFormControl:
                  this.checkAgencyPolicyResp.customerName,
                contactnoFormControl: this.checkAgencyPolicyResp.contractNumber,
                emailFormControl: this.checkAgencyPolicyResp.email,
                phonenoFormControl: this.checkAgencyPolicyResp.phoneNo,
                // deadlinedateFormControl: this.checkAgencyPolicyResp.dedlineDate,
                // effectivedateFormControl: this.checkAgencyPolicyResp.effectiveDate,
              });
            }
          });
        }
      },
      () => {
        this.showTopCenter("error", "Error", "Mauvais numéro de contrat");
      },
    );
  }

  showTopCenter(severity = "info", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
    });
  }
  clear() {
    this.messageService.clear();
  }

  handleFormCstmPayAtAgent() {
    this.myFormCstmPayAtAgent = this.formBuilder.group({
      customernameFormControl: new FormControl({ value: "", disabled: true }),
      contactnoFormControl: new FormControl({ value: "", disabled: true }),
      productnameFormControl: new FormControl({ value: "", disabled: true }),
      emailFormControl: new FormControl({ value: "", disabled: true }),
      phonenoFormControl: new FormControl({ value: "", disabled: true }),
      deadlinedateFormControl: new FormControl({ value: "", disabled: true }),
      effectivedateFormControl: new FormControl({ value: "", disabled: true }),
      agencycodeFormControl: new FormControl("", [Validators.required]),
      dateofpaymentFormControl: new FormControl(new Date(), [
        Validators.required,
      ]),
      receiptidFormControl: new FormControl("", [Validators.required]),
      paymentmethodFormControl: new FormControl("", [Validators.required]),
      amtreceivedFormControl: new FormControl(
        false,
        Validators.pattern("true"),
      ),
    });
  }
}
