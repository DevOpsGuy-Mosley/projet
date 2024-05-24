import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { uploadFile } from "&app/@core/utils/upload-file";
import { IDENTITY_DOCUMENTS } from "&app/@shares/constants";
import { SelectValues } from "&app/agent-modules/models";
import { DocType } from "&app/agent-modules/models/InfoServiceDS";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { DatePipe } from "@angular/common";
import {
  AfterViewInit,
  Component,
  EventEmitter,
  Inject,
  Input,
  Output,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";

@Component({
  selector: "app-quote-mngquote-buy-apa-prsnlinfo",
  templateUrl: "./quote-mngquote-buy-apa-prsnlinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-apa-prsnlinfo.component.scss"],
  providers: [DatePipe],
})
export class QuoteMngquoteBuyApaPrsnlinfoComponent implements AfterViewInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input() quoteApaSteperForms: FormGroup;

  idfile: Files;
  iddocVersofilename = "Sélectionnez le fichier";
  iddocRectofilename = "Sélectionnez le fichier";

  maxDate: Date;

  identityDocuments: SelectValues[] = IDENTITY_DOCUMENTS;

  constructor(
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.maxDate = new Date();
      this.maxDate.setFullYear(this.maxDate.getFullYear() - 18);
    }, 0);
  }

  handleTitleTrackBy: TrackByFunction<SelectValues> = (index, value) =>
    value.value;

  onChange(event: Event, typeDoc: string) {
    const tempfile: Files = uploadFile(event);

    this.idfile = tempfile;

    if (typeDoc === "verso") {
      this.iddocVersofilename = tempfile.name;
      this.quoteApaSteperForms?.get("personalInfoForms")?.patchValue({
        iddocumentNameVerso: this.idfile,
      });
    } else if (typeDoc === "recto") {
      this.iddocRectofilename = tempfile.name;
      this.quoteApaSteperForms?.get("personalInfoForms")?.patchValue({
        iddocumentNameRecto: this.idfile,
      });
    }
  }
}
