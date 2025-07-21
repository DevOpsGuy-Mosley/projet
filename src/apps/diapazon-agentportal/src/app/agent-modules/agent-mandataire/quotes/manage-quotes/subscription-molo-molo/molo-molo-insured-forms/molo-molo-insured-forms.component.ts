import { UserService } from "&app/@core/services/user-service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { uploadFileByAsync } from "&app/@core/utils/upload-file";
import { UserModule } from "&app/@shares";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import {
  Customer,
  CustomerDetail,
  CustomerUpdateDTO,
} from "&app/agent-modules/models";
import {
  MoloMoloInsuredForms,
  SubscriptionMoloMoloForms,
} from "&app/agent-modules/models/molo-molo.module";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { CommonModule, DatePipe } from "@angular/common";
import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";
import { MessageService } from "primeng/api";

@Component({
  selector: "app-molo-molo-insured-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatToolbarModule,
    MatIconModule,
    TranslateModule,
    MatDatepickerModule,
    MatOptionModule,
    MatSelectModule,
    MatButtonModule,
    MatStepperModule,
  ],
  providers: [MessageService, TranslationService],
  templateUrl: "./molo-molo-insured-forms.component.html",
  styleUrl: "./molo-molo-insured-forms.component.scss",
})
export class MoloMoloInsuredFormsComponent implements OnChanges, AfterViewInit {
  @Input() subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;
  @Input() isEmailExit: boolean;

  @Output() handleGoToNextInsuredForm: EventEmitter<boolean> =
    new EventEmitter<boolean>();

  moloMoloInsuredForms: FormGroup<MoloMoloInsuredForms>;
  uploadIdDocumentName = "uploadIdDocument";
  isEditable = false;
  agentProfile: UserModule;
  uploadIdDocument: Files;
  genderOptions: { label: string; value: "Male" | "Female" }[] = [
    { label: "female", value: "Female" },
    { label: "male", value: "Male" },
  ];

  constructor(
    public datepipe: DatePipe,
    private customerService: CustomerServiceService,
    private messageService: MessageService,
    private translationService: TranslationService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    private basicLoaderService: BasicLoaderService,
    private userService: UserService,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    const isEmailExitCurrentValue = changes.isEmailExit.currentValue;
    this.isEditable = !isEmailExitCurrentValue;
    this.handledformChange();
  }

  ngAfterViewInit(): void {
    this.moloMoloInsuredForms = this.subscriptionMoloMoloForms?.get(
      "moloMoloInsuredForms",
    ) as FormGroup<MoloMoloInsuredForms>;

    this.agentProfile = this.userService.getUserInfos();
  }

  handledformChange(): void {
    if (this.isEditable) {
      this.subscriptionMoloMoloForms?.get("moloMoloInsuredForms")?.enable();
    } else {
      this.subscriptionMoloMoloForms?.get("moloMoloInsuredForms")?.disable();
    }
  }

  get firstnameControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("firstname");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "form_firstname_warning";
      }
    }
    return undefined;
  }

  get lastnameControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("lastname");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "form_lastname_warning";
      }
    }
    return undefined;
  }

  get birthdateControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("birthdate");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "birth_date_warning";
      }
    }
    return undefined;
  }

  get phoneNoFormControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("phone");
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

  get idCardTypeControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("idCardType");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "id_card_type_warning";
      }
    }
    return undefined;
  }

  get idNumberControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("idNumber");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "id_number_warning";
      }
    }
    return undefined;
  }

  get genderControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("gender");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }

  get matrimonialstatusControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("matrimonialstatus");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "maritalstatus_warning";
      }
    }
    return undefined;
  }

  get addressControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("address");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "address_warning";
      }
    }
    return undefined;
  }

  get birthplaceControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("birthplace");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "birth_place_warning";
      }
    }
    return undefined;
  }

  async handleUploadIdDocument(event: Event) {
    try {
      const tempfiles: Files = await uploadFileByAsync(event);
      this.uploadIdDocumentName = tempfiles.name;
      tempfiles.content = tempfiles.content.split(",")[1];
      this.uploadIdDocument = tempfiles;
      this.subscriptionMoloMoloForms?.get("moloMoloInsuredForms").setValue({
        ...this.subscriptionMoloMoloForms?.get("moloMoloInsuredForms").value,
        uploadIdDocument: tempfiles,
      });
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }

  onsetEdit() {
    this.isEditable = true;
    this.handledformChange();
  }

  onEdit(): void {
    const moloMoloInsuredFormsData = this.getMoloMoloInsuredFormsData();
    const email = this.getEmailFromForm();

    moloMoloInsuredFormsData.birthdate = this.formatBirthdate(
      moloMoloInsuredFormsData.birthdate,
    );
    moloMoloInsuredFormsData.accountNumber = this.normalizeAccountNumber(
      moloMoloInsuredFormsData.accountNumber,
    );

    const customerDetails: CustomerDetail = {
      ...moloMoloInsuredFormsData,
      email,
    };

    const newData: CustomerUpdateDTO = {
      idDiapazon: Number(moloMoloInsuredFormsData.idDiapazon),
      customerDetails,
    };

    this.customerService.updateCustomer(newData)?.subscribe({
      next: () => {
        this.isEditable = false;
      },
      error: () => {
        this.translateErrorsMessage(
          "warn",
          "Avertissement",
          "update_Customer_warning",
        );
      },
    });
  }

  private getMoloMoloInsuredFormsData(): any {
    return {
      ...this.subscriptionMoloMoloForms?.get("moloMoloInsuredForms")?.value,
    };
  }

  private getEmailFromForm(): string {
    return (
      this.subscriptionMoloMoloForms?.get("emailExistForm")?.value?.email || ""
    );
  }

  private formatBirthdate(date: string): string {
    return this.datepipe.transform(date, "yyyy-MM-dd") || "";
  }

  private normalizeAccountNumber(accountNumber: number): number {
    return accountNumber === 0 || accountNumber === null ? 0 : accountNumber;
  }

  translateErrorsMessage(severity: string, summary: string, value: string) {
    this.translationService
      .handleTranslateMessage(value)
      .subscribe((detail) => {
        this.showTopCenter(severity, summary, detail);
      });
  }

  showTopCenter(severity: string, summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 3800,
    });
  }

  handleAddCustomer() {
    const moloMoloInsuredData = this.subscriptionMoloMoloForms?.get(
      "moloMoloInsuredForms",
    ).value;

    const emailExistFormData =
      this.subscriptionMoloMoloForms?.get("emailExistForm").value;

    moloMoloInsuredData.birthdate =
      this.datepipe.transform(moloMoloInsuredData.birthdate, "yyyy-MM-dd") ??
      "";

    const customerData = {
      idDiapazon: moloMoloInsuredData?.idDiapazon ?? "",
      idCardType: moloMoloInsuredData?.idCardType ?? "",
      idNumber: moloMoloInsuredData?.idNumber ?? "",
      firstname: moloMoloInsuredData?.firstname ?? "",
      lastname: moloMoloInsuredData?.lastname ?? "",
      birthdate: moloMoloInsuredData?.birthdate ?? "",
      birthplace: moloMoloInsuredData?.birthplace ?? "",
      phone: moloMoloInsuredData?.phone ?? "",
      accountNumber: moloMoloInsuredData?.accountNumber ?? 0,
      agentCode: this.agentProfile.codedp ?? "",
      address: moloMoloInsuredData?.address ?? "",
      profession: moloMoloInsuredData?.profession ?? "",
      employer: moloMoloInsuredData?.employer ?? "",
      postalAddress: moloMoloInsuredData?.postalAddress ?? "",
      rib: moloMoloInsuredData?.rib ?? "",
      email: emailExistFormData.email ?? "",
      matrimonialstatus: moloMoloInsuredData.matrimonialstatus as
        | "Single"
        | "Married"
        | "Divorced",
      gender: moloMoloInsuredData.gender as "M" | "F",
    };

    this.basicLoaderService.handleBundleLoading(true);
    this.customerService.postCustomer(customerData).subscribe({
      next: (res) => {
        this.basicLoaderService.handleBundleLoading(false);
        this.patchInsuredForm(res as any);
        this.isEmailExit = true;
        this.handleGoToNextInsuredForm.emit(true);
      },
      error: () => {
        this.basicLoaderService.handleBundleLoading(false);
        this.handleGoToNextInsuredForm.emit(false);
        this.translateErrorsMessage(
          "warn",
          "Avertissement",
          "update_Customer_warning",
        );
      },
    });
  }

  private patchInsuredForm(data: Customer): void {
    const {
      customerID,
      firstname,
      lastname,
      birthdate,
      birthplace,
      phone,
      matrimonialstatus,
      idCardType,
      idNumber,
      gender,
      address,
      postalAddress,
      accountNumber,
      profession,
      employer,
      rib,
      idDiapazon,
    } = data || {};

    const safe = <T>(value: T | undefined | null, fallback: T) =>
      value ?? fallback;

    this.subscriptionMoloMoloForms.get("moloMoloInsuredForms")?.patchValue({
      customerID,
      firstname,
      lastname: safe(lastname, ""),
      birthdate: safe(birthdate, ""),
      birthplace: safe(birthplace, ""),
      phone: safe(phone, ""),
      matrimonialstatus: safe(matrimonialstatus, ""),
      idCardType: safe(idCardType, ""),
      idNumber: safe(idNumber, ""),
      gender: safe(gender, ""),
      address: address && address !== "" ? address : "N/A",
      postalAddress: safe(postalAddress, ""),
      accountNumber: safe(accountNumber, 0),
      agentCode: "",
      profession: safe(profession, ""),
      employer: safe(employer, ""),
      rib: safe(rib, ""),
      idDiapazon,
      uploadIdDocument: this.uploadIdDocument,
    });
  }
}
