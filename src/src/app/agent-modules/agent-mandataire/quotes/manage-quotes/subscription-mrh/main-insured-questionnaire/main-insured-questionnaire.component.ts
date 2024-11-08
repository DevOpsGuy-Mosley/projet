import { getFileType, isUploadFileMaxSize } from "&app/@core/utils/upload-file";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-main-insured-questionnaire",
  templateUrl: "./main-insured-questionnaire.component.html",
  styleUrls: ["./main-insured-questionnaire.component.scss"],
})
export class MainInsuredQuestionnaireComponent implements OnInit {
  @Input() subscriptionSteperForms: FormGroup;

  @Output() summaryPreloadEvent = new EventEmitter<boolean>();

  minCurrentDate: Date = new Date();
  labelSelectPhoto = "Sélectionnez les photos";
  idfile: Files;

  uploadedFiles: {
    content: string;
    doctype: number;
    name: string;
  }[] = [];

  constructor() {}

  ngOnInit(): void {}

  get presenceDayWindowsErrors() {
    const field = this.subscriptionSteperForms
      ?.get("mainInsuredQuestionnaireForms")
      ?.get("presenceDayWindows");

    if (field?.errors && (field.touched || field.dirty)) {
      return "question_warning_message";
    }

    return undefined;
  }

  get haspetsOrNonDomesticAnimalsErrors() {
    const field = this.subscriptionSteperForms
      ?.get("mainInsuredQuestionnaireForms")
      ?.get("haspetsOrNonDomesticAnimals");

    if (field?.errors && (field.touched || field.dirty)) {
      return "question_warning_message";
    }

    return undefined;
  }

  get hasGeneratorErrors() {
    const field = this.subscriptionSteperForms
      ?.get("mainInsuredQuestionnaireForms")
      ?.get("hasGenerator");

    if (field?.errors && (field.touched || field.dirty)) {
      return "question_warning_message";
    }

    return undefined;
  }

  get hasAlarmSystemOrSubscriptionsServiceErrors() {
    const field = this.subscriptionSteperForms
      ?.get("mainInsuredQuestionnaireForms")
      ?.get("hasAlarmSystemOrSubscriptionsService");

    if (field?.errors && (field.touched || field.dirty)) {
      return "question_warning_message";
    }

    return undefined;
  }

  get hasSurveillanceCameraErrors() {
    const field = this.subscriptionSteperForms
      ?.get("mainInsuredQuestionnaireForms")
      ?.get("hasSurveillanceCamera");

    if (field?.errors && (field.touched || field.dirty)) {
      return "question_warning_message";
    }

    return undefined;
  }

  get hasSecurityLockErrors() {
    const field = this.subscriptionSteperForms
      ?.get("mainInsuredQuestionnaireForms")
      ?.get("hasSecurityLock");

    if (field?.errors && (field.touched || field.dirty)) {
      return "question_warning_message";
    }

    return undefined;
  }

  onChange(event: Event) {
    const tempfiles: Files = {
      content: "",
      doctype: 0,
      name: "",
    };

    const target = event.target as HTMLInputElement;

    if (target?.files) {
      for (let i = 0; i < target.files.length; i++) {
        const file: File = (target.files as FileList)[i];
        const reader = new FileReader();
        const currentMaxSize = 5 * 1024 * 1024; // 10 MB

        if (!isUploadFileMaxSize(file.size, currentMaxSize)) {
          reader.readAsDataURL(file);

          reader.onload = () => {
            if (reader.result !== null) {
              tempfiles.content = reader.result.toString() || "";
            }
          };

          tempfiles.name = file.name as string;
          tempfiles.doctype =
            getFileType(
              tempfiles?.name?.split(".")?.pop()?.toUpperCase() as string,
            ) || 0;
        } else {
          alert("La taille du fichier ne doit pas dépasse  (5MB)");
        }

        this.uploadedFiles.push(tempfiles);
      }
      setTimeout(() => {
        this.subscriptionSteperForms
          ?.get("mainInsuredQuestionnaireForms")
          ?.patchValue({
            homePhotos: this.uploadedFiles,
          });
      }, 1000);
    }
  }

  onClickNext() {
    this.summaryPreloadEvent.emit(true);
  }
}
