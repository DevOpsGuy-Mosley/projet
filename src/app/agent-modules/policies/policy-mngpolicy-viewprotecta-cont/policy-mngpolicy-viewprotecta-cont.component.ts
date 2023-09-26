import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';

@Component({
  selector: 'app-policy-mngpolicy-viewprotecta-cont',
  templateUrl: './policy-mngpolicy-viewprotecta-cont.component.html',
  styleUrls: ['./policy-mngpolicy-viewprotecta-cont.component.scss']
})
export class PolicyMngpolicyViewprotectaContComponent implements OnInit {

  hideRequired: boolean = true;
  date:string;
  statusvalue:string='';
  deathcapital:number;
  periodicity:string='';
  newcontribution:number;
  status:boolean=true;
  deathmodify:boolean=true;
  modify:boolean=true;
  modifycontribn:any;
  periodicitymodify:boolean=true;
  statusbind:string='';
  periodicitybind:string='';
  deathcapbind:number;
  contrbtnbind:number;

  fGViewProtectaContract = this.formBuilder.group({
    numAmount: new FormControl(''),
    numNoOfContrbtn: new FormControl(''),
    numContractNum: new FormControl(''),
    txtProductName: new FormControl(''),
    txtStatus: new FormControl(''),
    txtOptionSubcribed: new FormControl(''),
    numDeathCapital: new FormControl(''),
    numAnnualPremium: new FormControl(''),
    numContribution: new FormControl(''),
    txtPeriodicity: new FormControl(''),
    dateDateofSubscription: new FormControl(''),
    numDurationofContract: new FormControl('')
  });


  constructor(private formBuilder: FormBuilder) { }

  ngOnInit(): void {
  }

  btnModifyStatus(data:boolean){
    this.status=!data;
  }

  btnModifyDeathCapital(data:boolean){

    this.deathmodify=!data;
    this.modify=true;
    this.periodicitymodify=true;
  }

  btnModifyContribution(data:boolean){

    this.modify=!data;
    this.deathmodify=true;
    this.periodicitymodify=true;
  }

  btnModifyPeriodicity(data:boolean){
    this.periodicitymodify=!data;
    this.deathmodify=true;
    this.modify=true;
  }

  fnContractInfo(){

  }

}
