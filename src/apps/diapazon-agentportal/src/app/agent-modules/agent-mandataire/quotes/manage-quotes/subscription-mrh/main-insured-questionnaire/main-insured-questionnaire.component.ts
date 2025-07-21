import { getFileType, isUploadFileMaxSize } from "&app/@core/utils/upload-file";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-main-insured-questionnaire",
  templateUrl: "./main-insured-questionnaire.component.html",
})
export class MainInsuredQuestionnaireComponent {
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

  async onChange(event: Event) {
    const target = event.target as HTMLInputElement;

    if (target?.files) {
      const files = Array.from(target.files); // Convert FileList to an array
      const currentMaxSize = 5 * 1024 * 1024; // 5 MB

      const fileProcessingPromises = files.map(async (file) => {
        if (!isUploadFileMaxSize(file.size, currentMaxSize)) {
          // File size check failed
          alert("La taille du fichier ne doit pas dépasser 5MB");
          return; // Skip this file
        }

        const tempFile = await this.processFile(file);
        this.uploadedFiles.push(tempFile);
      });

      // Wait for all files to be processed before updating the form
      await Promise.all(fileProcessingPromises);

      this.updateForm();
    }
  }

  // Function to process each file: read its content and determine its type
  async processFile(file: File): Promise<Files> {
    const tempFile: Files = {
      content: "",
      doctype: 0,
      name: file.name,
    };

    const fileContent = await this.readFile(file);
    tempFile.content = fileContent;

    tempFile.doctype =
      getFileType(file.name.split(".").pop()?.toUpperCase()) || 0;

    return tempFile;
  }

  // Function to read the file asynchronously using FileReader
  async readFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        const result = reader.result;
        if (result instanceof ArrayBuffer) {
          const decoder = new TextDecoder("utf-8");
          resolve(decoder.decode(result) || "");
        } else if (typeof result === "string") {
          resolve(result || "");
        } else {
          resolve(String(result) || "");
        }
      };

      reader.onerror = (error) => {
        // Rejecting with an instance of Error to satisfy SonarLint rule
        reject(
          new Error(
            `Failed to read file: ${file.name}, Error: ${error.type || "Unknown error"}`,
          ),
        );
      };

      reader.readAsDataURL(file); // Or use readAsText() based on your file type
    });
  }

  updateForm() {
    if (this.uploadedFiles.length > 0) {
      this.subscriptionSteperForms
        ?.get("mainInsuredQuestionnaireForms")
        ?.patchValue({
          homePhotos: this.uploadedFiles,
        });
    }
  }

  onClickNext() {
    this.summaryPreloadEvent.emit(true);
  }
}
