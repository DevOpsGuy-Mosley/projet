import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";

import { DatePipe } from "@angular/common";
import {
  AZAssurProductQouteCalcs,
  LifeQuoteCalcinputs,
  LifeQuoteCalcRequest,
  LifeQuoteCalcResponseValues,
  QuoteReferenceValues,
  SaveLifeQuoteValuesReq,
  SaveLifeQuoteValuesResp,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import { Errors, Gender } from "&app/agent-modules/models/commonDS";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
import { QuoteGetquoteSuccesspopupComponent } from "../quote-getquote-successpopup/quote-getquote-successpopup.component";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/get-quotes/quote-getquote-etudes-viewquote/quote-getquote-etudes-viewquote.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/getquote/quote-getquote-etudes-viewquote/quote-getquote-etudes-viewquote.component.ts
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { EditLeadToCustomerComponent } from "../edit-lead-to-customer/edit-lead-to-customer.component";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

@Component({
  selector: "app-quote-getquote-etudes-viewquote",
  templateUrl: "./quote-getquote-etudes-viewquote.component.html",
  styleUrls: ["./quote-getquote-etudes-viewquote.component.scss"],
  providers: [DatePipe],
})
export class QuoteGetquoteEtudesViewquoteComponent {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

  @Input() quoteEtudeForm: FormGroup;
  @Input() customer: CustomerInfos;

  lifeQuoteCalcinputsobj: LifeQuoteCalcinputs = {
    gender: 0,
    subscriptionType: 0,
    productcode: 0,
    plancode: 0,
    haveExistingpolicy: false,
    initialContribution: 0,
    benafitsAmount: 0,
    curntMonthContribution: 0,
    newMonthContribution: 0,
    dOB: "",
    retirementAge: 0,
    contributionStartDate: "",
  };

  lifeQuoteCalcRequest: LifeQuoteCalcRequest = {
    agentId: 0,
    lifeQuoteCalcinputsobj: this.lifeQuoteCalcinputsobj,
  };

  exstpolicy = false;
  radioselection = true;
  isSubmitedLoading = false;

  lifeQuoteCalcinputs: LifeQuoteCalcinputs = {
    gender: 0,
    subscriptionType: 0,
    productcode: 0,
    plancode: 0,
    haveExistingpolicy: false,
    initialContribution: 0,
    benafitsAmount: 0,
    curntMonthContribution: 0,
    newMonthContribution: 0,
    dOB: "",
    retirementAge: 0,
    contributionStartDate: "",
  };

  quoteReferenceValues: QuoteReferenceValues = {
    autoKey: 0,
    productName: "",
    nUM_PROD: 0,
    planName: "",
    nUM_REGIME: 0,
    tX_GEST: 0,
    tX_ACQ: 0,
    tX_CHARG: 0,
    tX_TAXE: 0,
    pRIME_DC_AN: 0,
    pRIME_TIRAGE: 0,
    tXINT_SIMUL: 0,
    initialContribution: 0,
    term_yrs: 0,
    quoteValidity: 0,
    renteFuneral: 0,
  };

  aZAssurProductQouteCalcs: AZAssurProductQouteCalcs = {
    haveExistingpolicy: false,
    genderType: 0,
    productCode: 0,
    plansCode: 0,
    subscriptionType: 0,
    date_simulation: "",
    age_ret: 0,
    age_act: 0,
    date_naissance: "",
    apport: 0,
    cot_old: 0,
    cot_deces: 0,
    cot_new: 0,
    terme: "",
    date_deb_cot: "",
    tx_charg: 0,
    tx_reval: 0,
    i_an: 0,
    i_mois: 0,
    i_quart: 0,
    uo_old: 0,
    uo_new: 0,
    q_mois: 0,
    q_an: 0,
    duree_cot_rest: 0,
    duree_garDC_restante: 0,
    cot_dec_reval: 0,
    cotAmountCurrent: 0,
    cotAmountNew: 0,
    cotAmountDiff: 0,
    cotTermSavingsCur: 0,
    cotTermSavingsNew: 0,
    cotTermSavingsDiff: 0,
    cotAccumulationCur: 0,
    cotAccumulationNew: 0,
    cotAccumulationDiff: 0,
    epargne_terme: 0,
    benefitsCot_new: 0,
    benefitsContri_diff: 0,
    quoteReferenceValuesObj: this.quoteReferenceValues,
  };
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };

  lifeQuoteCalcResponseValues: LifeQuoteCalcResponseValues = {
    gender: 0,
    subscriptionType: 0,
    product: "",
    plan: 0,
    curntContr: 0,
    newContr: 0,
    contrDifference: 0,
    termSavWthCurntContr: 0,
    termSavWthNewContr: 0,
    termSavDifference: 0,
    accumulationWthCurntContr: 0,
    accumulationWthNewContr: 0,
    accumulationDifference: 0,
    annualdeathpremium: 0,
    actualAge: 0,
    remainingYears: 0,
    remainingMonths: 0,
    termofcontract: "",
    loadingrate: 0,
    revaluationrate: 0,
    benefitsContr: 0,
    benefitTermSav: 0,
    benefitAccumulation: 0,
    benefitoldContr: 0,
    benefitNewContr: 0,
    benefitContrDifference: 0,
    lifeQuoteCalcinputsObj: this.lifeQuoteCalcinputs,
    lifeQuoteCalculatedValuesObj: this.aZAssurProductQouteCalcs,
    apiStatus: false,
    apiErrorDtls: this.errors,
  };

  saveLifeQuoteValuesReq: SaveLifeQuoteValuesReq = {
    customerEmail: "",
    lifeQuoteCalcResponseValuesObj: this.lifeQuoteCalcResponseValues,
  };

  saveLifeQuoteValuesResp: SaveLifeQuoteValuesResp;

  constructor(
    private _dialogService: DialogService,
    private datePipe: DatePipe,
    private lifequotecalcservice: LifequotecalcServiceService,

    private customerShareService: CustomerShareService,
    private customerServiceService: CustomerServiceService,
    private basicLoaderService: BasicLoaderService,
    public formateNumbeService: FormateNumbeService,
  ) {}

  onView() {
    setTimeout(() => {
      if (this.lifequotecalcservice?.getEtudesSubDetails()) {
        this.lifeQuoteCalcResponseValues =
          this.lifequotecalcservice?.getEtudesSubDetails() as LifeQuoteCalcResponseValues;
      }

      if (
        this.lifeQuoteCalcResponseValues.curntContr != 0 &&
        this.lifeQuoteCalcResponseValues.newContr != 0 &&
        this.lifeQuoteCalcResponseValues.subscriptionType === 0
      ) {
        this.exstpolicy = true;

        let gender = "";
        if (this.lifeQuoteCalcResponseValues.gender === Gender.Male) {
          gender = "Masculin";
        } else if (this.lifeQuoteCalcResponseValues.gender === Gender.Female) {
          gender = "Féminin";
        }

        let plan = "";
        if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode ===
          80
        ) {
          plan = `${this.formateNumbeService.handleFormateCurrentNumber(
            250000,
          )} par an sur 5 ans`;
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode ===
          81
        ) {
          plan = `${this.formateNumbeService.handleFormateCurrentNumber(
            250000,
          )} par an sur 7 ans`;
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode ===
          82
        ) {
          plan = `${this.formateNumbeService.handleFormateCurrentNumber(
            500000,
          )} par an sur 5 ans`;
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode ===
          83
        ) {
          plan = `${this.formateNumbeService.handleFormateCurrentNumber(
            500000,
          )} par an sur 7 ans`;
        }

        const remaining: string =
          this.lifeQuoteCalcResponseValues.remainingYears +
          " Ans " +
          this.lifeQuoteCalcResponseValues.remainingMonths +
          " Mois ";

        const loading: string =
          this.lifeQuoteCalcResponseValues.loadingrate * 100 + "%";

        const revaluation: string =
          this.lifeQuoteCalcResponseValues.revaluationrate * 100 + "%";

        if (this.lifeQuoteCalcResponseValues.curntContr) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              currentcontrbnFormControl:
                this.formateNumbeService.handleFormateCurrentNumber(250000),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.newContr) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              newcontrbnFormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues?.newContr ??
                    this.lifeQuoteCalcResponseValues?.benefitsContr,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.contrDifference) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              difference1FormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.contrDifference,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.termSavWthCurntContr) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              withcurrentcontrbnFormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.termSavWthCurntContr,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.termSavWthNewContr) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              withnewcontrbnFormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.termSavWthNewContr,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.termSavDifference) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              difference2FormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.termSavDifference,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.accumulationWthCurntContr) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              withcurrentcontrbn2FormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.accumulationWthCurntContr,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.accumulationWthNewContr) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              withnewcontrbn2FormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.accumulationWthNewContr,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.accumulationDifference) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              difference3FormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.accumulationDifference,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.annualdeathpremium) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              deathFormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.annualdeathpremium,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue({
            termFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              "dd-MM-yyyy",
            ),
          });
        }

        this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue({
          productFormControl: this.lifeQuoteCalcResponseValues.product,
          planFormControl: plan,
          genderFormControl: gender,
          ageFormControl: this.lifeQuoteCalcResponseValues.actualAge,

          monthFormControl: remaining,
          loadingFormControl: loading,
          revaluationFormControl: revaluation,
        });
      } else if (
        this.lifeQuoteCalcResponseValues.curntContr != 0 &&
        this.lifeQuoteCalcResponseValues.subscriptionType === 0
      ) {
        this.exstpolicy = false;

        let gender = "";
        if (this.lifeQuoteCalcResponseValues.gender === Gender.Male) {
          gender = "Masculin";
        } else if (this.lifeQuoteCalcResponseValues.gender === Gender.Female) {
          gender = "Féminin";
        }

        let plan = "";
        if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode ===
          80
        ) {
          plan = `${this.formateNumbeService.handleFormateCurrentNumber(
            250000,
          )} par an sur 5 ans `;
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode ===
          81
        ) {
          plan = `${this.formateNumbeService.handleFormateCurrentNumber(
            250000,
          )} par an sur 7 ans`;
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode ===
          82
        ) {
          plan = `${this.formateNumbeService.handleFormateCurrentNumber(
            500000,
          )} par an sur 5 ans`;
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode ===
          83
        ) {
          plan = `${this.formateNumbeService.handleFormateCurrentNumber(
            500000,
          )} par an sur 7 ans`;
        }

        const remaining: string =
          this.lifeQuoteCalcResponseValues.remainingYears +
          " Ans " +
          this.lifeQuoteCalcResponseValues.remainingMonths +
          " Mois ";

        const loading: string =
          this.lifeQuoteCalcResponseValues.loadingrate * 100 + "%";

        const revaluation: string =
          this.lifeQuoteCalcResponseValues.revaluationrate * 100 + "%";

        if (this.lifeQuoteCalcResponseValues.curntContr) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              contrbnFormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.curntContr,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.termSavWthCurntContr) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              termsavingsFormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.termSavWthCurntContr,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.accumulationWthCurntContr) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              totalcontrbnFormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.accumulationWthCurntContr,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.annualdeathpremium) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              deathFormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.annualdeathpremium,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue({
            termFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              "dd-MM-yyyy",
            ),
          });
        }

        this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue({
          productFormControl: this.lifeQuoteCalcResponseValues.product,
          planFormControl: plan,
          genderFormControl: gender,
          ageFormControl: this.lifeQuoteCalcResponseValues.actualAge,
          monthFormControl: remaining,
          loadingFormControl: loading,
          revaluationFormControl: revaluation,
        });
      } else if (this.lifeQuoteCalcResponseValues.subscriptionType === 1) {
        this.exstpolicy = false;
        this.radioselection = false;
        let gender = "";
        if (this.lifeQuoteCalcResponseValues.gender === Gender.Male) {
          gender = "Masculin";
        } else if (this.lifeQuoteCalcResponseValues.gender === Gender.Female) {
          gender = "Féminin";
        }

        let plan = "";
        if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode ===
          80
        ) {
          plan = `${this.formateNumbeService.handleFormateCurrentNumber(
            250000,
          )} par an sur 5 ans`;
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode ===
          81
        ) {
          plan = `${this.formateNumbeService.handleFormateCurrentNumber(
            250000,
          )}  par an sur 7 ans`;
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode ===
          82
        ) {
          plan = `${this.formateNumbeService.handleFormateCurrentNumber(
            500000,
          )} par an sur 5 ans`;
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode ===
          83
        ) {
          plan = `${this.formateNumbeService.handleFormateCurrentNumber(
            500000,
          )}  par an sur 7 ans `;
        }

        const remaining: string =
          this.lifeQuoteCalcResponseValues.remainingYears +
          " Ans " +
          this.lifeQuoteCalcResponseValues.remainingMonths +
          " Mois ";

        const loading: string =
          this.lifeQuoteCalcResponseValues.loadingrate * 100 + "%";

        const revaluation: string =
          this.lifeQuoteCalcResponseValues.revaluationrate * 100 + "%";

        if (this.lifeQuoteCalcResponseValues.benefitsContr) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              contrbnFormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.benefitsContr,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.benefitTermSav) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              termsavingsFormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.benefitTermSav,
                ),
            },
            { emitEvent: false },
          );
        }

        if (this.lifeQuoteCalcResponseValues.annualdeathpremium) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue(
            {
              deathFormControl:
                this.formateNumbeService.handleFormateCurrentNumber(
                  this.lifeQuoteCalcResponseValues.annualdeathpremium,
                ),
            },
            { emitEvent: false },
          );
        }
        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue({
            termFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              "dd-MM-yyyy",
            ),
          });
        }

        this.quoteEtudeForm?.get("quoteEtudesViewForm")?.patchValue({
          productFormControl: this.lifeQuoteCalcResponseValues.product,
          planFormControl: plan,
          genderFormControl: gender,
          ageFormControl: this.lifeQuoteCalcResponseValues.actualAge,
          monthFormControl: remaining,
          loadingFormControl: loading,
          revaluationFormControl: revaluation,
        });
      }
    }, 1);
  }

  SaveQuote() {
    this.isSubmitedLoading = true;
    this.customerServiceService
      .uniqueCustomerEmailValidators(this.customer.emailID)
      .subscribe({
        next: () => {
          const dialogRef = this._dialogService.showDialog(
            EditLeadToCustomerComponent,
            { email: this.customer.emailID },
          );

<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/get-quotes/quote-getquote-etudes-viewquote/quote-getquote-etudes-viewquote.component.ts
          dialogRef.afterClosed().subscribe((value) => {
            if (value.isUpdateData) {
              this.lifeQuoteCalcSave(value?.email);
            } else {
              this.isSubmitedLoading = false;
            }
          });
=======
          dialogRef
            .afterClosed()
            .subscribe((value: { isUpdateData: boolean; email: string }) => {
              if (value.isUpdateData) {
                this.lifeQuoteCalcSave(value?.email);
              }
            });
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/getquote/quote-getquote-etudes-viewquote/quote-getquote-etudes-viewquote.component.ts
        },
        error: () => {
          this.lifeQuoteCalcSave();
        },
      });
  }

  async lifeQuoteCalcSave(email?: string) {
    this.isSubmitedLoading = true;
    this.basicLoaderService.handleBundleLoading(true);
    this.lifeQuoteCalcResponseValues =
      (await this.lifequotecalcservice?.getEtudesSubDetails()) as LifeQuoteCalcResponseValues;

    this.saveLifeQuoteValuesReq.lifeQuoteCalcResponseValuesObj =
      this.lifeQuoteCalcResponseValues;

    this.saveLifeQuoteValuesReq.customerEmail = email
      ? email
      : this.customer.emailID || "";

    (
      await this.lifequotecalcservice.LifeQuoteCalcSave(
        this.saveLifeQuoteValuesReq,
      )
    ).subscribe({
      next: (data: SaveLifeQuoteValuesResp) => {
        this.saveLifeQuoteValuesResp = data;
        this.isSubmitedLoading = true;

        this.basicLoaderService.handleBundleLoading(false);
        if (this.saveLifeQuoteValuesResp.apiStatus) {
          this.customerShareService.setCustomer({
            emailID: "",
            firstName: "",
            lastName: "",
            phoneNumber: "",
            dateofBirth: "",
            gender: "",
          });

          this.isSubmitedLoading = false;

          this._dialogService.showDialog(QuoteGetquoteSuccesspopupComponent);
        }
      },
      error: () => {
        this.basicLoaderService.handleBundleLoading(false);
      },
    });
  }
}
