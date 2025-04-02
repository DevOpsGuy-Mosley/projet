import { TranslationService } from "&app/@core/utils";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { CountryModel } from "&app/agent-modules/models";
import { CountriesService } from "&app/agent-modules/services/countries.service";
import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatStepper } from "@angular/material/stepper";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { AzVoyageViewsComponent } from "./az-voyage-views/az-voyage-views.component";
import { Observable } from "rxjs";
import { handleCountriesAutocompletionFilteredOptions } from "&app/@core/utils/handle-autocompletion-filtered-options";
import { CompareDateValidator } from "&app/@core/utils/forms-validations/compareDateValidator";
import { voyageInsuranceAgeValidator } from "&app/@core/utils/forms-validations/voyage-insurance-age-validator";

@Component({
  selector: "app-az-voyage",
  templateUrl: "./az-voyage.component.html",
  styleUrls: ["./az-voyage.component.scss"],
})
export class AzVoyageComponent implements OnInit {
  @ViewChild("stepper") myStepper: MatStepper;

  @ViewChild(AzVoyageViewsComponent)
  childAzVoyageViewsComponent: AzVoyageViewsComponent;

  quoteVoyageForms: FormGroup;

  filteredTravelDestinationOptions: Observable<CountryModel[]>;

  customer: CustomerInfos;
  countries: CountryModel[] = [];
  lang = "";

  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
    private countriesService: CountriesService,
    private customerShareService: CustomerShareService,
    private _dialogService: DialogService,
  ) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
    this.handleQuoteVoyageForms();
    this.getCountries();
    this.lang = localStorage.getItem("lang") || "fr";
    this.getCustomerSubscript();
  }

  getCountries() {
    this.countriesService.getCountriesByStore().subscribe((counties) => {
      this.countries = counties.filter((country) => country.iso3 !== "CIV");
      this.handleTravelDestinationAutocompletion(this.countries);
    });
  }

  handleTravelDestinationAutocompletion(countries: CountryModel[]) {
    const makeAbstractControl = this.quoteVoyageForms
      .get("vayageSubscriptionForms")
      ?.get("travelDestination");

    this.filteredTravelDestinationOptions =
      handleCountriesAutocompletionFilteredOptions(
        makeAbstractControl,
        countries,
      );
  }

  getCustomerSubscript() {
    this.customerShareService.getCustomer().subscribe((currentCustomer) => {
      this.customer = currentCustomer;
    });
    this.onQuoteCreating();
  }

  onQuoteCreating() {
    if (this.customer.emailID === "") {
      this._dialogService.showDialog(QuoteCreatingConditionsDialogComponent);
    }
  }

  aftersubmit(data: boolean) {
    if (data) {
      this.childAzVoyageViewsComponent.onAzVoyageViews();
      setTimeout(() => {
        this.myStepper.selectedIndex = 2;
      }, 1);
    }
  }

  handleQuoteVoyageForms() {
    this.quoteVoyageForms = this.fb.group({
      customerEtudesForms: this.fb.group({
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        emailID: ["", [Validators.required, Validators.email]],
        phoneNumber: ["", Validators.required],
      }),

      vayageSubscriptionForms: this.fb.group({
        departureDate: ["", Validators.required],
        returnDate: [
          "",
          [Validators.required, CompareDateValidator("departureDate")],
        ],
        dateOfBirth: ["", [Validators.required, voyageInsuranceAgeValidator()]],
        travelDestination: ["", Validators.required],
      }),
      quoteVoyageViewFroms: this.fb.group({
        dateArrive: [""],
        dateDepart: [""],
        dateExpiration: [""],
        dateNaissance: [""],
        dateSuppression: [""],
      }),
    });
  }
}
