import { Component, EventEmitter, Inject, Output } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { PolicyMngpolicyViewlifebenfAddpopupComponent } from "../policy-mngpolicy-viewlifebenf-addpopup/policy-mngpolicy-viewlifebenf-addpopup.component";
import { Beneficiary } from "&app/agent-modules/models/commonDS";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { MatDialog } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewprotecta-benf",
  templateUrl: "./policy-mngpolicy-viewprotecta-benf.component.html",
  styleUrls: ["./policy-mngpolicy-viewprotecta-benf.component.scss"],
})
export class PolicyMngpolicyViewprotectaBenfComponent {
  @Output() BeneficiaryEvent = new EventEmitter<boolean>();
  @Output() SelectBeneficiaryEvent = new EventEmitter<boolean>();

  benef: number;
  add = false;
  addbenf = false;
  nochange = false;
  addbenfflag = false;
  ngSelect = "LEGAL";
  hideRequired = true;
  count = 0;
  type = true;
  contractNum = "";
  email = "";

  benfchange = false;
  legalbenf = false;

  fGBenefInfo: FormGroup;

  benefy: Beneficiary[];

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialog,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handlefGBenefInfo();
    translateCalendar(this._locale, this._adapter);
  }

  AddBenefy() {
    this.dialog.open(PolicyMngpolicyViewlifebenfAddpopupComponent);
  }
  onbenefchange(value: string) {
    this.benfchange = true;

    if (value == "LEGAL") {
      this.legalbenf = true;
      this.SelectBeneficiaryEvent.emit(true);
      this.addbenf = false;
      this.add = false;
      this.nochange = false;
    } else if (value == "BENEFICIAIRE") {
      this.legalbenf = false;
      this.SelectBeneficiaryEvent.emit(false);
      this.nochange = false;
      this.addbenf = true;
      this.add = true;
    } else if (value == "No Changes") {
      this.add = false;
      this.legalbenf = false;
      this.addbenf = false;
      this.SelectBeneficiaryEvent.emit(true);
    }
  }

  onModify(data: boolean) {
    this.type = !data;
  }

  handlefGBenefInfo() {
    this.fGBenefInfo = this.formBuilder.group({
      ddnbenficiary: new FormControl(""),
      txtbenficiary: new FormControl(""),
    });
  }
}
