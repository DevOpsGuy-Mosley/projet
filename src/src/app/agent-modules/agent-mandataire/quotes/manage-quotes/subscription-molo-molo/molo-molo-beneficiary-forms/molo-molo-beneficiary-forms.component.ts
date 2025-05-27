import {
  QUOTES_TABLE_CLICKABLE_FIELDS,
  QUOTES_TABLE_COLUNMS,
} from "&app/@shares/constants/molo-molo";
import {
  BeneficiaryFormGroup,
  BeneficiaryFormsContentData,
  SubscriptionMoloMoloForms,
} from "&app/agent-modules/models/molo-molo.module";

import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Inject, Input, Output } from "@angular/core";
import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatChipsModule } from "@angular/material/chips";
import {
  DateAdapter,
  MAT_DATE_LOCALE,
  MatOptionModule,
} from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { formatDate } from "&app/@core/utils/format-date";
import { TableModule } from "primeng/table";
import { BeneficiaryFormsContentComponent } from "../beneficiary-forms-content/beneficiary-forms-content.component";
import { MatDialog } from "@angular/material/dialog";
import { DialogDeleteComponent } from "&app/@shares/components/dialog-delete/dialog-delete.component";

@Component({
  selector: "app-molo-molo-beneficiary-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    TranslateModule,
    MatRadioModule,
    MatChipsModule,
    MatButtonModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatSelectModule,
    MatOptionModule,
    MatToolbarModule,
    MatIconModule,
    TableModule,
    BeneficiaryFormsContentComponent,
  ],
  providers: [{ provide: MAT_DATE_LOCALE, useValue: "fr" }],
  templateUrl: "./molo-molo-beneficiary-forms.component.html",
  styleUrl: "./molo-molo-beneficiary-forms.component.scss",
})
export class MoloMoloBeneficiaryFormsComponent {
  @Input() subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;
  @Output() handleSetSommaryFormsValues = new EventEmitter<boolean>();
  @Output() createOneBeneficiaryGroup =
    new EventEmitter<BeneficiaryFormGroup>();
  isOtherToSpecify = false;
  uploadIdDocumentName = "uploadIdDocument";
  beneficiaryEditData: BeneficiaryFormsContentData;
  beneficiaries: BeneficiaryFormsContentData[];
  isEnabledToAddBeneficiary = false;
  isEditBeneficiary = false;
  beneficiaryEditDataIndex: number;
  totalPercentage = 0;

  colunms = QUOTES_TABLE_COLUNMS;
  clickableFields = QUOTES_TABLE_CLICKABLE_FIELDS;

  constructor(
    private datePipeTransformService: DatePipeTransformService,
    private fb: FormBuilder,
    private dateAdapter: DateAdapter<Date>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
    public dialog: MatDialog,
  ) {
    this._locale = "fr";
    this.dateAdapter.setLocale(this._locale);
  }

  onSelectedBeneficiaryType(value: string) {
    this.isOtherToSpecify = value === "OTHER";
    this.subscriptionMoloMoloForms
      .get("beneficiaryForms")
      ?.get("beneficiaryType")
      ?.setValue(value);
  }

  onSubmitbeneficiaryForms(beneficiaryFormsData: BeneficiaryFormsContentData) {
    this.handleBeneficiariesArrayData(beneficiaryFormsData);
    this.isEnabledToAddBeneficiary = true;
  }

  handleBeneficiariesArrayData(beneficiary: BeneficiaryFormsContentData): void {
    if (!beneficiary) return;

    const formattedBeneficiary: BeneficiaryFormsContentData = {
      ...beneficiary,
      birthdateBeneficiary: formatDate(
        this.datePipeTransformService,
        beneficiary.birthdateBeneficiary as unknown as Date,
      ),
    };

    this.beneficiaries = [...(this.beneficiaries || []), formattedBeneficiary];

    this.editBeneficiaryFormData();
  }

  editBeneficiaryFormData(): void {
    const beneficiariesControl = this.subscriptionMoloMoloForms.get(
      "beneficiaryForms.beneficiaries",
    ) as FormArray;

    beneficiariesControl.clear(); // clear existing controls

    this.beneficiaries.forEach((beneficiary) => {
      beneficiariesControl.push(
        this.fb.group({
          firstnameBeneficiary: [beneficiary?.firstnameBeneficiary],
          lastnameBeneficiary: [beneficiary?.lastnameBeneficiary],
          birthdateBeneficiary: [beneficiary?.birthdateBeneficiary],
          idCardTypeBeneficiary: [beneficiary?.idCardTypeBeneficiary],
          idNumberBeneficiary: [beneficiary?.idNumberBeneficiary],
          phoneBeneficiary: [beneficiary?.phoneBeneficiary],
          relationship: [beneficiary?.relationship],
          percentage: [beneficiary?.percentage],
          uploadIdDocumentBeneficiary: this.fb.group({
            content: [beneficiary?.uploadIdDocumentBeneficiary.content],
            doctype: [beneficiary?.uploadIdDocumentBeneficiary.doctype],
            name: [beneficiary?.uploadIdDocumentBeneficiary.name],
          }),
        }),
      );
    });

    this.totalPercentage = this.calculatePercentage();
  }

  onAddBeneficiary() {
    this.isEnabledToAddBeneficiary = false;
    this.isEditBeneficiary = false;
  }

  get beneficiariesArray(): FormArray {
    return this.subscriptionMoloMoloForms.get(
      "beneficiaryForms.beneficiaries",
    ) as FormArray;
  }

  editBeneficiary(beneficiary: BeneficiaryFormsContentData, index: number) {
    this.beneficiaryEditDataIndex = index;
    this.beneficiaryEditData = beneficiary;
    this.isEnabledToAddBeneficiary = false;
    this.isEditBeneficiary = true;
  }

  onsubmitEditBeneficiary(beneficiary: BeneficiaryFormsContentData) {
    this.isEditBeneficiary = false;
    this.beneficiaryEditData = null;
    this.updateFirstBeneficiaryName(beneficiary);
    this.isEnabledToAddBeneficiary = true;
  }

  updateFirstBeneficiaryName(beneficiary: BeneficiaryFormsContentData): void {
    const control = this.beneficiariesArray.at(this.beneficiaryEditDataIndex);
    if (control) {
      control.patchValue(beneficiary);
    }

    this.beneficiaries[this.beneficiaryEditDataIndex] = {
      ...this.beneficiaries[this.beneficiaryEditDataIndex],
      ...beneficiary,
    };

    this.editBeneficiaryFormData();
  }

  deleteBeneficiary(beneficiary: BeneficiaryFormsContentData, index: number) {
    const dialogRef = this.dialog.open(DialogDeleteComponent, {
      width: "250px",
      data: {
        beneficiary: beneficiary,
        title: "beneficiary_deletion_title",
        message: "beneficiary_deletion_message",
      },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.removeBeneficiary(index);
      }
    });
  }

  removeBeneficiary(index: number): void {
    const beneficiariesControl = this.subscriptionMoloMoloForms.get(
      "beneficiaryForms.beneficiaries",
    ) as FormArray;

    if (index >= 0 && index < this.beneficiaries.length) {
      beneficiariesControl.removeAt(index);
      this.beneficiaries.splice(index, 1);
      this.totalPercentage = this.calculatePercentage();
      this.editBeneficiaryFormData();
    }
  }

  calculatePercentage() {
    const beneficiaries = this.beneficiariesArray.value;
    const totalPercentage = beneficiaries.reduce(
      (sum: number, beneficiary: { percentage: number }) =>
        sum + (Number(beneficiary.percentage) || 0),
      0,
    );
    if (totalPercentage > 100) {
      this.subscriptionMoloMoloForms
        .get("beneficiaryForms")
        ?.get("percentage")
        ?.setErrors({ max: true });
    } else {
      this.subscriptionMoloMoloForms
        .get("beneficiaryForms")
        ?.get("percentage")
        ?.setErrors(null);
    }
    return totalPercentage;
  }

  isTotalPercentageValid(): boolean {
    const total = Number(this.totalPercentage ?? 0);
    const isFormInvalid =
      this.subscriptionMoloMoloForms.get("beneficiaryForms")?.invalid ?? false;

    if (this.isOtherToSpecify) {
      const exceedsLimitWithOther = total === 100 && this.isOtherToSpecify;

      return !exceedsLimitWithOther || isFormInvalid;
    }
    return isFormInvalid;
  }

  onGoToNext() {
    const subscriptionMoloMoloFormsData = this.subscriptionMoloMoloForms?.value;
    console.log("subscriptionMoloMoloFormsData", subscriptionMoloMoloFormsData);
    this.handleSetSommaryFormsValues.emit(true);
  }
}
