import { uploadFile } from "&app/@core/utils/upload-file";
import { IDENTITY_DOCUMENTS, PERSONAL_TITLE } from "&app/@shares/constants";
import { SelectValues } from "&app/agent-modules/models";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { Component, Input, OnInit, TrackByFunction } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-mrh-insured-information",
  templateUrl: "./mrh-insured-information.component.html",
  styleUrls: ["./mrh-insured-information.component.scss"],
})
export class MrhInsuredInformationComponent implements OnInit {
  @Input() subscriptionSteperForms: FormGroup;
  hideRequired = true;
  personalTitle = PERSONAL_TITLE;
  identityDocuments = IDENTITY_DOCUMENTS;
  iddocRectofilename = "Sélectionnez le fichier";
  iddocVersofilename = "Sélectionnez le fichier";
  idfile: Files;
  maxDate = new Date();

  communeList = [
    { value: "01_AB", label: "Abobo" },
    { value: "02_CO", label: "Cocody" },
    { value: "03_YOP", label: "Yopougon" },
    { value: "04_Bg", label: "Binger-ville" },
  ];

  constructor() {}

  ngOnInit(): void {}

  handleTitleTrackBy: TrackByFunction<SelectValues> = (_, value) => value.value;

  onChange(event: Event, typeDoc: string) {
    const tempfile: Files = uploadFile(event);

    this.idfile = tempfile;

    if (typeDoc === "verso") {
      this.iddocVersofilename = tempfile.name;
      this.subscriptionSteperForms?.get("insuredInformationForms")?.patchValue({
        backPart: this.idfile,
      });
    } else if (typeDoc === "recto") {
      this.iddocRectofilename = tempfile.name;
      this.subscriptionSteperForms?.get("insuredInformationForms")?.patchValue({
        rectoPart: this.idfile,
      });
    }
  }

  get titleErrors() {
    const insuredInformationForms = this.subscriptionSteperForms.get(
      "insuredInformationForms",
    );
    const titleField = insuredInformationForms?.get("title");

    if (titleField?.errors && (titleField.touched || titleField.dirty)) {
      return "title_warning_message";
    }

    return undefined;
  }

  get fullnameErrors() {
    const insuredInformationForms = this.subscriptionSteperForms.get(
      "insuredInformationForms",
    );
    const titleField = insuredInformationForms?.get("fullName");

    if (titleField?.errors && (titleField.touched || titleField.dirty)) {
      return "fullname_warning_message";
    }

    return undefined;
  }

  get phoneErrors() {
    const insuredInformationForms = this.subscriptionSteperForms.get(
      "insuredInformationForms",
    );
    const field = insuredInformationForms?.get("phone");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "phone_warning_message";
      } else if (field?.errors?.["minlength"]) {
        return "phone_number_warning";
      } else if (field?.errors?.["maxlength"]) {
        return "phone_number_warning";
      } else if (field?.errors?.["pattern"]) {
        return "phone_number_warning";
      }
    }
    return undefined;
  }

  get emailErrors(): string | undefined {
    const insuredInformationForms = this.subscriptionSteperForms.get(
      "insuredInformationForms",
    );
    const field = insuredInformationForms?.get("email");

    if (field?.errors) {
      if (field.errors.required && (field.touched || field.dirty)) {
        return "email_required";
      } else if (field.errors.email && (field.touched || field.dirty)) {
        return "emailvalide_warning";
      } else if (!field.touched || !field.dirty) {
        return "email_required";
      }
    }

    return undefined;
  }

  get dateOfBirthErrors() {
    const insuredInformationForms = this.subscriptionSteperForms.get(
      "insuredInformationForms",
    );
    const field = insuredInformationForms?.get("birthOfDate");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "birthOfDate_warning_message";
      }
    }
    return undefined;
  }

  get communeErrors() {
    const insuredInformationForms = this.subscriptionSteperForms.get(
      "insuredInformationForms",
    );
    const titleField = insuredInformationForms?.get("commune");

    if (titleField?.errors && (titleField.touched || titleField.dirty)) {
      return "commune_warning_message";
    }

    return undefined;
  }

  get exactLocationErrors() {
    const insuredInformationForms = this.subscriptionSteperForms.get(
      "insuredInformationForms",
    );
    const titleField = insuredInformationForms?.get("exactLocation");

    if (titleField?.errors && (titleField.touched || titleField.dirty)) {
      return "exact_location_warning_message";
    }

    return undefined;
  }

  get partTypeErrors() {
    const insuredInformationForms = this.subscriptionSteperForms.get(
      "insuredInformationForms",
    );
    const partTypeField = insuredInformationForms?.get("partType");

    if (
      partTypeField?.errors &&
      (partTypeField.touched || partTypeField.dirty)
    ) {
      return "part_type_warning_message";
    }

    return undefined;
  }

  get partNoErrors() {
    const insuredInformationForms = this.subscriptionSteperForms.get(
      "insuredInformationForms",
    );
    const field = insuredInformationForms?.get("partNo");

    if (field?.errors && (field.touched || field.dirty)) {
      return "part_no_warning_message";
    }

    return undefined;
  }
}
