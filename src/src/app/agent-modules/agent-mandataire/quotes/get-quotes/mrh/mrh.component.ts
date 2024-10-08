import { TranslationService } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-mrh",
  templateUrl: "./mrh.component.html",
  styleUrls: ["./mrh.component.scss"],
})
export class MrhComponent implements OnInit {
  mrhForms: FormGroup;

  constructor(
    private translationService: TranslationService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
    this.handleMrhForm();
  }

  handleMrhForm() {
    this.mrhForms = this.fb.group({
      mrhSimulationForms: this.fb.group({
        contractDuretion: ["", Validators.required],
        insuredQuality: ["", Validators.required],
        roomDescription: ["", Validators.required],
        floorNo: [""],
        partsNo: ["", Validators.required],
        monthlyRentOrValue: ["", Validators.required],
        totalContent: ["", Validators.required],
        allITRisks: [""],
        effectiveDate: ["", Validators.required],
        hasSwimming: ["No"],
      }),
    });
  }
}
