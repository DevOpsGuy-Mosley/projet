import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { PolicyMngpolicyViewlifebenfAddpopupComponent } from '../policy-mngpolicy-viewlifebenf-addpopup/policy-mngpolicy-viewlifebenf-addpopup.component';

@Component({
  selector: 'app-policy-mngpolicy-viewprotecta-benf',
  templateUrl: './policy-mngpolicy-viewprotecta-benf.component.html',
  styleUrls: ['./policy-mngpolicy-viewprotecta-benf.component.scss']
})
export class PolicyMngpolicyViewprotectaBenfComponent implements OnInit {

  @Output() BeneficiaryEvent = new EventEmitter<boolean>();
  @Output() SelectBeneficiaryEvent = new EventEmitter<boolean>();

  benef: number;
  add: boolean = false;
  addbenf: boolean = false;
  nochange: boolean = false;
  benefy: any;
  addbenfflag: boolean = false;
  ngSelect = "LEGAL";
  hideRequired: boolean = true;
  count: number = 0;
  type: boolean = true;
  contractNum: string = "";
  email: string = "";

  benfchange:any;
  legalbenf:any;

  fGBenefInfo = this.formBuilder.group({
    ddnbenficiary: new FormControl(''),
    txtbenficiary: new FormControl('')
  });


  constructor(private formBuilder: FormBuilder,private dialog: MatDialog,) { }

  ngOnInit(): void {
  }

  AddBenefy() {
    let dialogRef = this.dialog.open(
      PolicyMngpolicyViewlifebenfAddpopupComponent
    );

  }
  onbenefchange(value: string) {

    console.log("value",value);
    this.benfchange = true;

  if (value == "LEGAL") {

    this.legalbenf = true;
    this.SelectBeneficiaryEvent.emit(true);
    this.addbenf = false;
    this.add=false;
    this.nochange=false;


    }

   else  if (value == "BENEFICIAIRE") {
    this.legalbenf = false;
    this.SelectBeneficiaryEvent.emit(false);
      this.nochange = false;
      this.addbenf = true;
      this.add=true;





    }
    else if (value == "No Changes") {
      this.add=false;
      this.legalbenf = false;
      this.addbenf = false;
      this.SelectBeneficiaryEvent.emit(true);

          // this.benefy = this.profilePolicyResp.lifePolicies.beneficiary;
          // console.log("benf", this.benefy);

      // if (this.profilePolicyResp.lifePolicies.beneficiary.length == 0) {
      //   this.nochange = false;
      // }
      // else {
      //   this.nochange = true;
      // }
    }
  }

  onModify(data: boolean) {
    this.type = !data;
  }

  btnEdit(firstname: any, lastname: any, email: any) {



  }

  btnDelete(firstname: string, lastname: string, email: string) {


  }



  onsteppernext(){

  }

  fnBeneficiaryInfo(){

  }


}
