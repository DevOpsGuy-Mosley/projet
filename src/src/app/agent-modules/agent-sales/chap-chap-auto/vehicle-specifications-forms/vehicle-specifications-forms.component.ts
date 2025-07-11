import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TrackByFunction,
} from "@angular/core";
import { AutoSubscriptionSteperForms } from "../../models/chap-chap-auto.modules";
import {
  AbstractControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from "@angular/forms";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";
import { MatIconModule } from "@angular/material/icon";
import { UploadFilesService } from "&app/@core/services/upload-files/upload-files.service";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { MatRadioModule } from "@angular/material/radio";
import { MatChipsModule } from "@angular/material/chips";
import { MatOptionModule } from "@angular/material/core";
import { MatSelectModule } from "@angular/material/select";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { newValueValidator } from "&app/@core/utils/forms-validations/quote-new-value";
import { venalValueValidator } from "&app/@core/utils/forms-validations/quote-venal-value-validator";
import { ThousandsSeparatorModule } from "&app/@core/directives/thousands-separator";
import { MatStepperModule } from "@angular/material/stepper";
import {
  MatSlideToggleChange,
  MatSlideToggleModule,
} from "@angular/material/slide-toggle";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { Observable } from "rxjs/internal/Observable";
import {
  GetVechDetailsParam,
  VechDetails,
  Vehicle,
} from "&app/agent-modules/models/InfoServiceDS";
import { UserModule } from "&app/@shares";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { handleAutocompletionFilteredOptions } from "&app/@core/utils/handle-autocompletion-filtered-options";
import { UserService } from "&app/@core/services/user-service";
import { OcrDataType, OcrDataVehicle } from "&app/@shares/models/ocr.model";
import { OcrAgentService } from "&app/@core/services/ocr-agent/ocr-agent.service";
import { NewEnergy } from "&app/agent-modules/models/commonDS";

@Component({
  selector: "app-vehicle-specifications-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatToolbarModule,
    TranslateModule,
    MatIconModule,
    MatRadioModule,
    MatChipsModule,
    MatOptionModule,
    MatSelectModule,
    MatStepperModule,
    MatDatepickerModule,
    ThousandsSeparatorModule,
    MatAutocompleteModule,
    MatSlideToggleModule,
  ],
  providers: [CurrencyPipe, DecimalPipe],
  templateUrl: "./vehicle-specifications-forms.component.html",
  styleUrl: "./vehicle-specifications-forms.component.scss",
})
export class VehicleSpecificationsComponent implements OnInit, AfterViewInit {
  @Input() subscriptionChapChapForms: FormGroup<AutoSubscriptionSteperForms>;
  @Input() isPrivateCar: boolean;

  @Output() handleAfterCalculate: EventEmitter<any> = new EventEmitter<any>();
  @Output() handledEdit: EventEmitter<boolean> = new EventEmitter<boolean>();

  scanVehicleRegistrationDoc = "scan_vehicle_registration_document";
  maxiDate = new Date();

  isSubmited = false;
  hasGPSProtection = false;
  hasToitPanoramique = false;

  isEnabledAutoValue = false;
  isCalculateSubmitted = false;
  isEssence = false;
  isGasoline = false;

  filteredOptions: Observable<Vehicle[]>;

  getVehicleDetailsParam: GetVechDetailsParam = {
    agentID: "",
    type: 0,
  };
  vehicleDetails: Vehicle[] = [];
  agentDtls: UserModule;
  numbersSeat: { value: number; label: string }[] = [];

  constructor(
    private uploadFilesService: UploadFilesService,
    private infoservice: InfoserviceServiceService,
    private userService: UserService,
    private ocrAgentService: OcrAgentService,
  ) {}

  ngOnInit(): void {
    this.handleNumberSeatGenerated();
  }

  ngAfterViewInit(): void {
    this.agentDtls = this.userService.getUserInfos();

    this.getVehicleDetailsParam.agentID = this.agentDtls.codedp;
    this.vehicleMakeList();
    this.applyFieldAutoValueValidators();
  }

  handleNumberSeatGenerated() {
    this.numbersSeat = Array.from({ length: 100 }, (_, i) => ({
      value: i + 1,
      label: (i + 1).toString(),
    }));
  }

  vehicleMakeList() {
    this.getVehicleDetailsParam.type = 0; // 1 for vehicle make
    this.infoservice
      .vehicleList(this.getVehicleDetailsParam)
      ?.subscribe(async (data: VechDetails) => {
        if (data.apistatus) {
          this.vehicleDetails = data.vehicleDtls;
          this.handleAutocompletion(this.vehicleDetails);
        }
      });
  }

  handleAutocompletion(vehiculeDetails: Vehicle[]) {
    const makeAbstractControl = this.subscriptionChapChapForms
      ?.get("vehicleSpecificationsForm")
      ?.get("marke");

    this.filteredOptions = handleAutocompletionFilteredOptions(
      makeAbstractControl,
      vehiculeDetails,
    );
  }

  vehiculeDetailsTrackBy: TrackByFunction<{ make: string; model: string[] }> = (
    _: number,
    payementMethod: { make: string; model: string[] },
  ) => payementMethod.make;

  applyFieldAutoValueValidators(): void {
    this.setFieldValidator("newValue", [
      Validators.required,
      newValueValidator(),
    ]);
    this.setFieldValidator("marketValue", [
      Validators.required,
      venalValueValidator(),
    ]);
  }

  private setFieldValidator(
    controlName: string,
    validators: ValidatorFn[],
  ): void {
    const control = this.getFormControl(controlName);
    if (control) {
      control.setValidators(validators);
      control.updateValueAndValidity();
    }
  }

  removeFieldValidators(): void {
    this.clearFieldValidator("newValue");
    this.clearFieldValidator("marketValue");
  }

  private clearFieldValidator(controlName: string): void {
    const control = this.getFormControl(controlName);
    if (control) {
      control.setValidators([]); // Remove all validators
      control.updateValueAndValidity();
    }
  }

  private getFormControl(controlName: string): AbstractControl | null {
    return (
      this.subscriptionChapChapForms
        ?.get("vehicleSpecificationsForm")
        ?.get(controlName) || null
    );
  }

  async handleDownloadVehicleRegistrationDoc(event: Event) {
    try {
      const tempfiles: Files =
        await this.uploadFilesService.uploadFileByAsync(event);
      tempfiles.content = tempfiles.content.split(",")[1];
      this.scanVehicleRegistrationDoc = tempfiles.name;

      const ocrData = {
        customerID: 0,
        emailID: this.agentDtls.nameid,
        filesUpload: tempfiles,
        ocrDataType: OcrDataType.CARTE_GRISE_AUTO,
      };

      console.log("ocrData==>>", ocrData);

      this.ocrAgentService.postOcrData<OcrDataVehicle>(ocrData).subscribe({
        next: (response) => {
          this.updateFormsData(response);
        },
        error: (err) => {
          console.log("ocrData err", err);
        },
      });
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }

  updateFormsData(ocrDataVehicle: OcrDataVehicle) {
    console.log("OcrDataVehicleRegistrationDoc==>", ocrDataVehicle);
    this.subscriptionChapChapForms
      ?.get("vehicleSpecificationsForm")
      .patchValue({
        ...this.subscriptionChapChapForms?.get("vehicleSpecificationsForm")
          .value,
        energy: this.formatFueltypeToFormEnergy(ocrDataVehicle.fuelType),
        fiscalPower: ocrDataVehicle.enginePower,
        numberSeats: Number(ocrDataVehicle.numberOfSeats),
        dateFirstCirculation: new Date(ocrDataVehicle.firstIssueDate),
        registrationNo: ocrDataVehicle.regCertRegNumber,
        marke: ocrDataVehicle.regCertCarMark,
        model: ocrDataVehicle.regCertCarModel,
      });
  }

  formatFueltypeToFormEnergy(fuelType: string) {
    this.isEssence = fuelType.includes("ESSENCE");
    this.isGasoline = fuelType.includes("GASOLINE");
    return this.isEssence
      ? NewEnergy.FUEL
      : this.isGasoline
        ? NewEnergy.DIESEL
        : NewEnergy.DEFAULT;
  }

  get fiscalPowerErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("vehicleSpecificationsForm")
      ?.get("fiscalPower");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }

  get makeErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("vehicleSpecificationsForm")
      ?.get("marke");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get modelErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("vehicleSpecificationsForm")
      ?.get("model");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get registrationNoErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("vehicleSpecificationsForm")
      ?.get("registrationNo");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["pattern"]) {
        return "registration_no_pattern";
      }
      return "req_field";
    }
    return null;
  }

  get numberSeatsErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("vehicleSpecificationsForm")
      ?.get("numberSeats");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }

  get dateFirstCirculationErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("vehicleSpecificationsForm")
      ?.get("dateFirstCirculation");

    if (field?.errors && (field.touched || field.dirty)) {
      return "first_circulation_date_errors_messge";
    }
    return undefined;
  }

  get newValueErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("vehicleSpecificationsForm")
      ?.get("newValue");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["invalidNewValueAmountValue"]) {
        return "newValue_amount_value_errors";
      } else if (field?.errors?.["inValideNumber"]) {
        return "inValide_number_errors";
      } else {
        return "req_field";
      }
    }
    return undefined;
  }

  get marktvalFormControlErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("vehicleSpecificationsForm")
      ?.get("marketValue");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["invalidAmountValue"]) {
        return "invalid_amount_value_errors";
      } else if (field?.errors?.["inValideNumber"]) {
        return "inValide_number_errors";
      } else {
        return "req_field";
      }
    }

    return undefined;
  }

  onChangeHasGPSProtection(event: MatSlideToggleChange) {
    this.hasGPSProtection = event.checked;
    const value = this.hasGPSProtection ? "OUI" : "NON";
    console.log("hasGPSProtection ===>>", value);

    //  this.subscriptionChapChapForms
    //   ?.get("vehicleSpecificationsForm").patchValue({
    //   protectionGPS: value,
    // });
  }

  onChangeToitPanoramique(event: MatSlideToggleChange) {
    this.hasToitPanoramique = event.checked;
    const value = this.hasToitPanoramique ? "OUI" : "NON";
    console.log("hasToitPanoramique ===>>", value);

    // this.subscriptionChapChapForms
    //   ?.get("vehicleSpecificationsForm").patchValue({
    //   toitPanoramique: value,
    // });
  }

  getformContainerColClass() {
    if (!this.isSubmited) {
      return "col-md-12";
    } else return "col-md-8";
  }

  onSubscribe() {
    const formData = this.subscriptionChapChapForms?.get(
      "vehicleSpecificationsForm",
    ).value;
    this.handleAfterCalculate.emit(formData);
    this.handledformChange();
  }

  onModify() {
    this.isCalculateSubmitted = false;
    this.isSubmited = false;
    this.handledEdit.emit(false);
    this.handledformChange();
  }

  onCalculate() {
    const formData = this.subscriptionChapChapForms
      ?.get("vehicleSpecificationsForm")
      .getRawValue();

    console.log("formData", formData);
    this.isSubmited = true;
    this.isCalculateSubmitted = true;
    this.handledEdit.emit(true);
    this.handledformChange();
  }

  handledformChange(): void {
    if (!this.isCalculateSubmitted) {
      this.subscriptionChapChapForms
        ?.get("vehicleSpecificationsForm")
        ?.enable();
    } else {
      this.subscriptionChapChapForms
        ?.get("vehicleSpecificationsForm")
        ?.disable();
    }
  }
}
