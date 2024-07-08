import { IDENTITY_DOCUMENTS, PERSONAL_TITLE } from "&app/@shares/constants";
import { CustomerDS } from "&app/agent-modules/models/CustomerDS";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import {
  AfterViewInit,
  Component,
  Input,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { SelectValues } from "&app/@core/auth/Model/authModelDS";
import { uploadFile } from "&app/@core/utils/upload-file";

@Component({
  selector: "app-quote-mngquote-buy-prsnlinfo",
  templateUrl: "./quote-mngquote-buy-prsnlinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-prsnlinfo.component.scss"],
})
export class QuoteMngquoteBuyPrsnlinfoComponent implements AfterViewInit {
  @Input() quoteManagerSteperForms: FormGroup;
  @Input() customerdetails: CustomerDS;

  idfile: Files;

  iddocRectofilename = "Sélectionnez le fichier";
  iddocVersofilename = "Sélectionnez le fichier";
  identityDocuments = IDENTITY_DOCUMENTS;
  personalTitle = PERSONAL_TITLE;

  ngAfterViewInit() {
    setTimeout(() => {
      this.initializeForm();
    }, 3000);
  }

  initializeForm() {
    this.quoteManagerSteperForms?.get("personalInfoForms")?.patchValue({
      title: this.customerdetails?.title ?? "",
      lastname: this.customerdetails?.lastName ?? "",
      firstname: this.customerdetails?.firstName ?? "",
    });
  }

  handleTitleTrackBy: TrackByFunction<SelectValues> = (_, value) => value.value;

  onChange(event: Event, typeDoc: string) {
    const tempfile: Files = uploadFile(event);

    this.idfile = tempfile;

    if (typeDoc === "verso") {
      this.iddocVersofilename = tempfile.name;
      this.quoteManagerSteperForms?.get("personalInfoForms")?.patchValue({
        iddocumentNameVerso: this.idfile,
      });
    } else if (typeDoc === "recto") {
      this.iddocRectofilename = tempfile.name;
      this.quoteManagerSteperForms?.get("personalInfoForms")?.patchValue({
        iddocumentNameRecto: this.idfile,
      });
    }
  }
}
