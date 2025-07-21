import {
  AfterViewInit,
  Component,
  EventEmitter,
  Inject,
  Input,
  Output,
} from "@angular/core";
import {
  AutoChapChapCotation401,
  AutoChapChapCotation402And403,
  AutoChapChapCotationResp,
  AutoSubscriptionSteperForms,
} from "../../models/chap-chap-auto.modules";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { CommonModule, DatePipe, DecimalPipe } from "@angular/common";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { TranslateModule } from "@ngx-translate/core";
import { MatButtonModule } from "@angular/material/button";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatStepperModule } from "@angular/material/stepper";
import {
  DateAdapter,
  MAT_DATE_LOCALE,
  MatOptionModule,
} from "@angular/material/core";
import { MatSelectModule } from "@angular/material/select";
import { ChapChapAutoService } from "../../services/chap-chap-auto/chap-chap-auto.service";
import {
  DirectQuestionFr,
  Seniority,
  TypeClient,
  TypeSouscription,
} from "&app/agent-modules/models/commonDS";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";

@Component({
  selector: "app-owner-information-form",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslateModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatButtonModule,
    MatStepperModule,
    MatOptionModule,
    MatSelectModule,
  ],
  providers: [DecimalPipe, { provide: MAT_DATE_LOCALE, useValue: "fr" }],
  templateUrl: "./owner-information-form.component.html",
  styleUrl: "./owner-information-form.component.scss",
})
export class OwnerInformationFormComponent implements AfterViewInit {
  @Input() subscriptionChapChapForms: FormGroup<AutoSubscriptionSteperForms>;
  @Input() isPrivateCar: boolean;

  @Output() handleAfterCalculate: EventEmitter<AutoChapChapCotationResp> =
    new EventEmitter<AutoChapChapCotationResp>();

  minDate: Date = new Date();
  agentDetails: UserModule;
  constructor(
    private chapChapAutoService: ChapChapAutoService,
    private datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
    private userService: UserService,
  ) {
    this._locale = "fr";
    this.dateAdapter.setLocale(this._locale);
  }
  ngAfterViewInit(): void {
    this.agentDetails = this.userService.getUserInfos();
  }

  get firstnameErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("ownerInformationForm")
      ?.get("firstname");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }
  get lastnameErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("ownerInformationForm")
      ?.get("lastname");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get phoneErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("ownerInformationForm")
      ?.get("ownerContact");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field.errors?.["pattern"]) {
        return "allow_only_number_warning";
      } else if (field.errors?.["minlength"]) {
        return "phone_number_warning";
      }
    }
    return undefined;
  }

  get professionControlErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("ownerInformationForm")
      ?.get("profession");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }
  get dateEffectErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("ownerInformationForm")
      ?.get("effectiveDate");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "form_date_warning";
      }
    }
    return undefined;
  }
  get contractDurationErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("ownerInformationForm")
      ?.get("contractDuration");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }

  onCalculate() {
    if (this.isPrivateCar) {
      const cotationData = this.formateFormDataToAutoChapChapCotation401Data();
      this.chapChapAutoService
        .autoChapChapCotation401(cotationData)
        .subscribe((CotationResp) => {
          this.handleAfterCalculate.emit(CotationResp);
        });
    } else {
      const cotation402And403Data =
        this.formateFormDataToAutoChapChapCotation402And403Data();

      this.chapChapAutoService
        .autoChapChapCotation402And403(cotation402And403Data)
        .subscribe((CotationResp) => {
          this.handleAfterCalculate.emit(CotationResp);
        });
    }
  }

  formateFormDataToAutoChapChapCotation401Data() {
    const { vehicleSpecificationsForm, ownerInformationForm } =
      this.subscriptionChapChapForms.value;
    const dateFirstCirculationFormated = this.formatDate(
      vehicleSpecificationsForm.dateFirstCirculation,
      "dd/MM/YYYY",
    );
    const data: AutoChapChapCotation401 = {
      profession: ownerInformationForm.profession,
      energie: vehicleSpecificationsForm.energy,
      puissance: Number(vehicleSpecificationsForm.fiscalPower),
      dmc: dateFirstCirculationFormated,
      valeurNeuve: Number(
        vehicleSpecificationsForm.newValue.replace(/\D+/g, ""),
      ),
      valeurVenale: Number(
        vehicleSpecificationsForm.marketValue.replace(/\D+/g, ""),
      ),
      nbrePlace: Number(vehicleSpecificationsForm.numberSeats),
      typeClient: TypeClient.NEW_CUSTOMER,
      seniority: Seniority.ZERO_YEAR,
      periodicity: ownerInformationForm.contractDuration,
      effectiveDate: this.formatDate(
        ownerInformationForm?.effectiveDate,
        "yyyy-MM-dd",
      ),
      immatriculation: vehicleSpecificationsForm.registrationNo,
      email: this.agentDetails.nameid,
      toitPanoramique: vehicleSpecificationsForm.toitPanoramique
        ? DirectQuestionFr.OUI
        : DirectQuestionFr.NON,
      protectionGPS: vehicleSpecificationsForm.protectionGPS
        ? DirectQuestionFr.OUI
        : DirectQuestionFr.NON,
      typeSouscription: TypeSouscription.AGENT,
      nomProprietaire: ownerInformationForm.firstname,
      prenomsProprietaire: ownerInformationForm.firstname,
      telephone: ownerInformationForm.ownerContact,
      marque: vehicleSpecificationsForm.marke,
      modele: vehicleSpecificationsForm.model,
    };
    return data;
  }

  formateFormDataToAutoChapChapCotation402And403Data() {
    const { vehicleSpecificationsForm } = this.subscriptionChapChapForms.value;
    const cotation402And403Data: AutoChapChapCotation402And403 = {
      ...this.formateFormDataToAutoChapChapCotation401Data(),
      categorie: `${vehicleSpecificationsForm.autoChapChapType}-TPrM`,
      chargeUtile: Number(vehicleSpecificationsForm.chargeUtile),
      tracteurRoutier: vehicleSpecificationsForm.tracteurRoutier
        ? DirectQuestionFr.OUI
        : DirectQuestionFr.NON,
      remorqueAssocie: vehicleSpecificationsForm.remorqueAssocie
        ? DirectQuestionFr.OUI
        : DirectQuestionFr.NON,
    };
    return cotation402And403Data;
  }

  private formatDate(date: Date, format: string): string {
    return this.datepipe.transform(date, format) || "";
  }
}
