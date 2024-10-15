import { uploadFile } from "&app/@core/utils/upload-file";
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
  constructor() {}

  ngOnInit(): void {}

  get effectiveDateErrors() {
    const field = this.subscriptionSteperForms
      ?.get("mainInsuredQuestionnaireForms")
      ?.get("effectiveDate");

    if (field?.errors && (field.touched || field.dirty)) {
      return "form_date_warning";
    }

    return;
  }

  onChange(event: Event) {
    const tempfile: Files = uploadFile(event);

    this.idfile = tempfile;
    this.labelSelectPhoto = tempfile.name;
    this.subscriptionSteperForms
      ?.get("mainInsuredQuestionnaireForms")
      ?.patchValue({
        homePhotos: this.idfile,
      });
  }

  onClickNext() {
    this.summaryPreloadEvent.emit(true);
  }
}
