import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Component, Inject, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-quote-mngquote-buy-auto-declaration",
  templateUrl: "./quote-mngquote-buy-auto-declaration.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-declaration.component.scss"],
})
export class QuoteMngquoteBuyAutoDeclarationComponent implements OnInit {
  hideRequired = true;
  customerName: string;
  bonuspercentage: string;
  bonus: string;
  EncodeText: string;

  fgDeclaration: FormGroup;

  constructor(
    private quoteservice: QuoteBuyServiceService,
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handlefgDeclaration();
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.customerName = sessionStorage.getItem("custmrname") || "";
    this.bonus = "10";
    this.fgDeclaration.patchValue({
      txtName: this.customerName,
      Encode:
        "Je, soussigné, " +
        this.customerName +
        " atteste avoir bénéficié d'une couverture d'assurance Automobile via la compagine avec un bonus de " +
        this.bonus +
        " .Durant les 12 derniers mis,je déclare sur l'honneur n'avoir enregistré aucun sinstre responsable.A défaut de certificat d'antériorité,la présente attestation est établie pour servir et valoir ce que de driot.",
    });

    this.bonusPercent(this.bonuspercentage);
  }

  bonusPercent(value: string) {
    if (value === "0") {
      this.bonus = "0";
    } else if (value === "10") {
      this.bonus = "10";
    } else if (value === "19") {
      this.bonus = "19";
    } else if (value === "25") {
      this.bonus = "0";
    } else if (value === "30") {
      this.bonus = "30";
    } else if (value === "35") {
      this.bonus = "35";
    }

    this.fgDeclaration.patchValue({
      Encode:
        "Je, soussigné, " +
        this.customerName +
        " atteste avoir bénéficié d'une couverture d'assurance Automobile via la compagine avec un bonus de " +
        this.bonus +
        " .Durant les 12 derniers mis,je déclare sur l'honneur n'avoir enregistré aucun sinstre responsable.A défaut de certificat d'antériorité,la présente attestation est établie pour servir et valoir ce que de driot.",
    });
  }
  btnCancel() {
    this.dialogRef.close(QuoteMngquoteBuyAutoDeclarationComponent);
  }
  btnConfirm(encode: string) {
    this.EncodeText = btoa(encode);

    this.quoteservice.setEncodetext(this.EncodeText);

    this.dialogRef.close(QuoteMngquoteBuyAutoDeclarationComponent);
  }

  handlefgDeclaration() {
    this.fgDeclaration = this.formBuilder.group({
      txtName: new FormControl("", [Validators.required]),
      ddnCompany: new FormControl("", [Validators.required]),
      ddnPercentage: new FormControl("10", [Validators.required]),
      Encode: [""],
    });
  }
}
