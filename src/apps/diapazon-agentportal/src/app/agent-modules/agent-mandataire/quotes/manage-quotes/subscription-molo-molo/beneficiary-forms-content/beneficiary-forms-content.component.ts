import { uploadFileByAsync } from "&app/@core/utils/upload-file";
import { FILES } from "&app/@shares/constants";
import { RELATIONS_SHIP_CODE } from "&app/@shares/constants/molo-molo";
import {
  BeneficiaryFormsContent,
  BeneficiaryFormsContentData,
  Gender,
  RelationshipCode,
} from "&app/agent-modules/models/molo-molo.module";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { CommonModule, DatePipe } from "@angular/common";
import {
  Component,
  EventEmitter,
  Inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from "@angular/core";
import {
  ReactiveFormsModule,
  FormsModule,
  FormGroup,
  FormBuilder,
  Validators,
} from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import {
  DateAdapter,
  MAT_DATE_LOCALE,
  MatOptionModule,
} from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";
import { TableModule } from "primeng/table";

@Component({
  selector: "app-beneficiary-forms-content",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    TranslateModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatSelectModule,
    MatOptionModule,
    MatToolbarModule,
    MatIconModule,
    TableModule,
  ],
  providers: [{ provide: MAT_DATE_LOCALE, useValue: "fr" }],
  templateUrl: "./beneficiary-forms-content.component.html",
  styleUrl: "./beneficiary-forms-content.component.scss",
})
export class BeneficiaryFormsContentComponent implements OnChanges {
  @Input() isEditBeneficiary: boolean;
  @Input() beneficiaryEditData: BeneficiaryFormsContentData;
  @Input() totalPercentage = 0;

  @Output() handleSubmitBeneficiaryForm =
    new EventEmitter<BeneficiaryFormsContentData>();

  @Output() submitEditBeneficiary =
    new EventEmitter<BeneficiaryFormsContentData>();

  maxDate = new Date();

  beneficiaryForms: FormGroup<BeneficiaryFormsContent>;
  uploadIdDocumentName = "uploadIdDocument";
  relationsShipCode = RELATIONS_SHIP_CODE;

  constructor(
    private fb: FormBuilder,
    private datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handlesubscriptionSteperFormsForms();
    this._locale = "fr";
    this.dateAdapter.setLocale(this._locale);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["isEditBeneficiary"]?.currentValue && this.isEditBeneficiary) {
      this.editBeneficiary(changes["beneficiaryEditData"]?.currentValue);
    } else {
      this.handeDefauldBeneficiaryFormsData();
    }
  }

  get isTotalPercentageValid(): boolean {
    const percentage = Number(
      this.beneficiaryForms?.get("percentage")?.value ?? 0,
    );

    const total = Number(this.totalPercentage) + percentage;

    if (total <= 100) {
      this.beneficiaryForms?.get("percentage")?.setErrors(null);
      return false;
    }
    this.beneficiaryForms?.get("percentage")?.setErrors({ max: true });

    return total > 100;
  }

  get firstnameControlErrors() {
    const field = this.beneficiaryForms?.get("firstnameBeneficiary");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "form_firstname_warning";
      }
    }
    return undefined;
  }

  get lastnameControlErrors() {
    const field = this.beneficiaryForms?.get("lastnameBeneficiary");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "form_lastname_warning";
      }
    }
    return undefined;
  }

  get birthdateControlErrors() {
    const field = this.beneficiaryForms?.get("birthdateBeneficiary");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "birth_date_warning";
      }
    }
    return undefined;
  }

  get idCardTypeControlErrors() {
    const field = this.beneficiaryForms?.get("idCardTypeBeneficiary");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "id_card_type_warning";
      }
    }
    return undefined;
  }

  get idNumberControlErrors() {
    const field = this.beneficiaryForms?.get("idNumberBeneficiary");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "id_number_warning";
      }
    }
    return undefined;
  }

  get percentageControlErrors() {
    const field = this.beneficiaryForms?.get("percentage");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "beneficiary_percentage_warning_message";
      } else if (field.errors?.["max"]) {
        return "beneficiary_percentage_required";
      }
    }
    return undefined;
  }

  get phoneNoFormControlErrors() {
    const field = this.beneficiaryForms?.get("phoneBeneficiary");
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

  get relationshipControlErrors() {
    const field = this.beneficiaryForms?.get("relationship");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "id_card_type_warning";
      }
    }
    return undefined;
  }

  get emailErrors() {
    const field = this.beneficiaryForms?.get("email");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "email_required";
      }
    }
    return undefined;
  }
  get genderControlErrors() {
    const field = this.beneficiaryForms?.get("gender");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }
  async handleUploadIdDocument(event: Event) {
    try {
      const tempfiles: Files = await uploadFileByAsync(event);
      this.uploadIdDocumentName = tempfiles.name;
      tempfiles.content = tempfiles.content.split(",")[1];

      this.beneficiaryForms.patchValue({
        ...this.beneficiaryForms.value,
        uploadIdDocumentBeneficiary: tempfiles,
      });
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }

  editBeneficiary(beneficiaryFormsData: BeneficiaryFormsContentData) {
    this.beneficiaryForms.patchValue({
      firstnameBeneficiary: beneficiaryFormsData?.firstnameBeneficiary ?? "",
      lastnameBeneficiary: beneficiaryFormsData?.lastnameBeneficiary ?? "",
      gender: beneficiaryFormsData?.gender,
      birthdateBeneficiary: new Date(
        beneficiaryFormsData?.birthdateBeneficiary,
      ) as unknown as string,
      idCardTypeBeneficiary: beneficiaryFormsData?.idCardTypeBeneficiary ?? "",
      idNumberBeneficiary: beneficiaryFormsData?.idNumberBeneficiary ?? "",
      phoneBeneficiary: beneficiaryFormsData?.phoneBeneficiary ?? "",
      relationship:
        beneficiaryFormsData?.relationship ?? RelationshipCode.Default,
      percentage: beneficiaryFormsData?.percentage ?? 0,
      uploadIdDocumentBeneficiary:
        beneficiaryFormsData?.uploadIdDocumentBeneficiary ?? FILES,
    });

    const percentage = Number(
      this.beneficiaryForms?.get("percentage")?.value ?? 0,
    );

    this.totalPercentage = Number(this.totalPercentage) - percentage;
  }

  onSubmited() {
    const beneficiaryFormsData = this.beneficiaryForms.value;

    this.handleSubmitBeneficiaryForm.emit(
      beneficiaryFormsData as BeneficiaryFormsContentData,
    );
    this.beneficiaryForms.reset();
  }

  private formatDate(date: Date, format: string): string {
    return this.datepipe.transform(date, format) || "";
  }

  onSubmitEditBeneficiary() {
    const beneficiaryFormsData = this.beneficiaryForms.value;

    const birthdate = this.formatDate(
      beneficiaryFormsData.birthdateBeneficiary as unknown as Date,
      "dd/MM/yyyy",
    );

    beneficiaryFormsData.birthdateBeneficiary = birthdate;
    this.submitEditBeneficiary.emit(
      beneficiaryFormsData as BeneficiaryFormsContentData,
    );
    this.isEditBeneficiary = false;
    this.beneficiaryForms.reset();
  }

  handeDefauldBeneficiaryFormsData() {
    this.beneficiaryForms.patchValue({
      firstnameBeneficiary: "",
      lastnameBeneficiary: "",
      birthdateBeneficiary: "",
      idCardTypeBeneficiary: "",
      idNumberBeneficiary: "",
      phoneBeneficiary: "",
      relationship: RelationshipCode.Default,
      uploadIdDocumentBeneficiary: undefined,
      percentage: 0,
    });
  }

  handlesubscriptionSteperFormsForms() {
    this.beneficiaryForms = this.fb.group({
      firstnameBeneficiary: ["", Validators.required],
      lastnameBeneficiary: ["", Validators.required],
      birthdateBeneficiary: ["", Validators.required],
      idCardTypeBeneficiary: [""],
      idNumberBeneficiary: [""],
      phoneBeneficiary: ["", Validators.required],
      email: [""],
      gender: [Gender.DEFAULT, Validators.required],
      relationship: [RelationshipCode.Default],
      percentage: [
        0,
        [Validators.required, Validators.min(0), Validators.max(100)],
      ],
      uploadIdDocumentBeneficiary: [FILES, Validators.required],
    });
  }
}
