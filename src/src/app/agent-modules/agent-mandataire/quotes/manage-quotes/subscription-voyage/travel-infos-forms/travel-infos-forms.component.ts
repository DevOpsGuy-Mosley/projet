import { TranslationService } from "&app/@core/utils";
import { uploadFile } from "&app/@core/utils/upload-file";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  Output,
} from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-travel-infos-forms",
  templateUrl: "./travel-infos-forms.component.html",
  styleUrls: ["./travel-infos-forms.component.scss"],
})
export class TravelInfosFormsComponent implements AfterViewInit {
  @Input() subscriptionSteperForms: FormGroup;
  @Output() handleSummaryForms = new EventEmitter<boolean>();

  travelerInformationForms: FormGroup;

  idfile: Files;
  iddocRectofilename = "Sélectionnez le fichier";
  constructor(private translationService: TranslationService) {}

  ngAfterViewInit() {
    this.translationService.handleTranslation();
    setTimeout(() => {
      this.travelerInformationForms = this.subscriptionSteperForms?.get(
        "travelerInformationForms",
      ) as FormGroup;
    });
  }

  onChange(event: Event) {
    const tempfile: Files = uploadFile(event);
    this.idfile = tempfile;

    this.iddocRectofilename = tempfile.name;
    this.subscriptionSteperForms?.get("travelerInformationForms")?.patchValue({
      iddocumentNameRecto: this.idfile,
    });
  }

  get iddocumentNameRectoErrors() {
    const field = this.subscriptionSteperForms
      ?.get("travelerInformationForms")
      ?.get("iddocumentNameRecto");

    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }

    return undefined;
  }

  onGoToNext() {
    this.handleSummaryForms.emit();
  }
}
