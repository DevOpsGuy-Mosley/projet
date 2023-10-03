import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-puntualpay-paysummary',
  templateUrl: './puntualpay-paysummary.component.html',
  styleUrls: ['./puntualpay-paysummary.component.scss']
})
export class PuntualpayPaysummaryComponent implements OnInit {
  hideRequired: boolean = true;
  minDate: Date;

  fGpaySummary = this.formBuilder.group({
    txtOfferName: new FormControl({ value: '', disabled: true }),
    numAmount: new FormControl({ value: '', disabled: true }),
    numMembershipfee: new FormControl({ value: '', disabled: true }),
    numOperatorfee: new FormControl({ value: '', disabled: true }),
    numTotalpayAmount: new FormControl({ value: '', disabled: true }),
    ddnPayMethod: new FormControl('', [Validators.required]),
    numPhoneNo: new FormControl('', [Validators.required])
  });

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {}
  fnPaySummary() {}
}
