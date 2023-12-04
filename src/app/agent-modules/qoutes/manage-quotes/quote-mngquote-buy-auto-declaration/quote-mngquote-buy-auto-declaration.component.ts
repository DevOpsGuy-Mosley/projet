import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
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
  bonus: any;
  EncodeText: any;

  fgDeclaration = this.formBuilder.group({
    txtName: new FormControl("", [Validators.required]),
    ddnCompany: new FormControl("", [Validators.required]),
    ddnPercentage: new FormControl("10", [Validators.required]),
    Encode: [""],
  });

  constructor(
    private quoteservice: QuoteBuyServiceService,
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<any>
  ) {}

  ngOnInit(): void {
    this.customerName = sessionStorage.getItem("custmrname") || "";
    this.bonus = 10;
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

  bonusPercent(value: any) {
    console.log(value);
    if (value == "0") {
      this.bonus = "0";
    } else if (value == "10") {
      this.bonus = "10";
    } else if (value == "19") {
      this.bonus = "19";
    } else if (value == "25") {
      this.bonus = "0";
    } else if (value == "30") {
      this.bonus = "30";
    } else if (value == "35") {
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
  btnConfirm(encode: any) {
    console.log("text1", encode);

    this.EncodeText = btoa(encode);

    this.quoteservice.setEncodetext(this.EncodeText);
    console.log("dddd", this.EncodeText);

    console.log("encodetext", this.EncodeText);
    console.log("text2", encode);
    this.dialogRef.close(QuoteMngquoteBuyAutoDeclarationComponent);
  }
}
