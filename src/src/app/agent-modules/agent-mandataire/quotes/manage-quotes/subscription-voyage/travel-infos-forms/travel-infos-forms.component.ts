import { TranslationService } from "&app/@core/utils";
import { uploadFile } from "&app/@core/utils/upload-file";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-travel-infos-forms",
  templateUrl: "./travel-infos-forms.component.html",
  styleUrls: ["./travel-infos-forms.component.scss"],
})
export class TravelInfosFormsComponent {
  @Input() subscriptionSteperForms: FormGroup;

  travelerInformationForms: FormGroup;

  idfile: Files;
  iddocRectofilename = "Sélectionnez le fichier";
  constructor(private translationService: TranslationService) {
    this.translationService.handleTranslation();

    this.travelerInformationForms = this.subscriptionSteperForms?.get(
      "travelerInformationForms",
    ) as FormGroup;
  }

  onChange(event: Event) {
    const tempfile: Files = uploadFile(event);
    this.idfile = tempfile;

    this.iddocRectofilename = tempfile.name;
    this.subscriptionSteperForms?.get("travelerInformationForms")?.patchValue({
      iddocumentNameRecto: this.idfile,
    });
  }
}
