import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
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

@Component({
  selector: "app-subscription-forms",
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
  ],
  providers: [CurrencyPipe, DecimalPipe],
  templateUrl: "./subscription-forms.component.html",
  styleUrl: "./subscription-forms.component.scss",
})
export class SubscriptionFormsComponent implements OnChanges {
  @Input() subscriptionChapChapForms: FormGroup<AutoSubscriptionSteperForms>;
  @Input() isPrivateCar: boolean;

  @Output() handleAfterCalculate: EventEmitter<any> = new EventEmitter<any>();
  @Output() handledEdit: EventEmitter<boolean> = new EventEmitter<boolean>();

  scanVehicleRegistrationDoc = "scan_vehicle_registration_document";
  maxiDate = new Date();

  isSubmited = false;

  isEnabledAutoValue = false;
  isCalculateSubmitted = false;

  constructor(private uploadFilesService: UploadFilesService) {}

  ngOnChanges(changes: SimpleChanges): void {
    const isPrivateCarCurrenteValue = changes.isPrivateCar.currentValue;
    if (isPrivateCarCurrenteValue) {
      // this.applyFieldValidators();
    }
  }

  onFormulaValueChange(event: string) {
    this.isEnabledAutoValue = event === "MEDIUM +";
    if (this.isEnabledAutoValue) {
      this.applyFieldValidators();
    } else {
      this.removeFieldValidators();
    }
  }

  applyFieldValidators(): void {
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
        ?.get("subscriptionForms")
        ?.get(controlName) || null
    );
  }

  async handleDownloadVehicleRegistrationDoc(event: Event) {
    try {
      const tempfiles: Files =
        await this.uploadFilesService.uploadFileByAsync(event);
      tempfiles.content = tempfiles.content.split(",")[1];
      this.scanVehicleRegistrationDoc = tempfiles.name;
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }

  get fiscalPowerErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("subscriptionForms")
      ?.get("fiscalPower");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }

  get numberSeatsErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("subscriptionForms")
      ?.get("numberSeats");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }

  get formulasErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("subscriptionForms")
      ?.get("formulas");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }
  get contractDurationErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("subscriptionForms")
      ?.get("contractDuration");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }

  get dateFirstCirculationErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("subscriptionForms")
      ?.get("dateFirstCirculation");

    if (field?.errors && (field.touched || field.dirty)) {
      return "first_circulation_date_errors_messge";
    }
    return undefined;
  }

  get newValueErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("subscriptionForms")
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
      ?.get("subscriptionForms")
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

  getformContainerColClass() {
    if (!this.isSubmited) {
      return "col-md-12";
    } else return "col-md-8";
  }

  onSubscribe() {
    const formData =
      this.subscriptionChapChapForms?.get("subscriptionForms").value;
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
      ?.get("subscriptionForms")
      .getRawValue();

    console.log("formData", formData);
    this.isSubmited = true;
    this.isCalculateSubmitted = true;
    this.handledEdit.emit(true);
    this.handledformChange();
  }

  handledformChange(): void {
    if (!this.isCalculateSubmitted) {
      this.subscriptionChapChapForms?.get("subscriptionForms")?.enable();
    } else {
      this.subscriptionChapChapForms?.get("subscriptionForms")?.disable();
    }
  }
}
