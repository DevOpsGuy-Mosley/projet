import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { PolicyMngpolicyViewautoContractComponent } from '../policy-mngpolicy-viewauto-contract/policy-mngpolicy-viewauto-contract.component';
import { PolicyMngpolicyViewautoSubscriberComponent } from '../policy-mngpolicy-viewauto-subscriber/policy-mngpolicy-viewauto-subscriber.component';
import { PolicyMngpolicyViewautoSummaryComponent } from '../policy-mngpolicy-viewauto-summary/policy-mngpolicy-viewauto-summary.component';
import { PolicyMngpolicyViewautoVehicleComponent } from '../policy-mngpolicy-viewauto-vehicle/policy-mngpolicy-viewauto-vehicle.component';

@Component({
  selector: 'app-policy-mngpolicy-viewstprauto',
  templateUrl: './policy-mngpolicy-viewstprauto.component.html',
  styleUrls: ['./policy-mngpolicy-viewstprauto.component.scss']
})
export class PolicyMngpolicyViewstprautoComponent implements OnInit {

  @ViewChild('stepper') myStepper: MatStepper;

  @ViewChild(PolicyMngpolicyViewautoContractComponent) childPolicyMngpolicyViewautoContractComponent:PolicyMngpolicyViewautoContractComponent;
  @ViewChild(PolicyMngpolicyViewautoSubscriberComponent) childPolicyMngpolicyViewautoSubscriberComponent:PolicyMngpolicyViewautoSubscriberComponent;
  @ViewChild(PolicyMngpolicyViewautoVehicleComponent) childPolicyMngpolicyViewautoVehicleComponent:PolicyMngpolicyViewautoVehicleComponent;
  @ViewChild(PolicyMngpolicyViewautoSummaryComponent) childPolicyMngpolicyViewautoSummaryComponent:PolicyMngpolicyViewautoSummaryComponent;

  selectedIndex = 0;
  constructor() { }

  ngOnInit(): void {
  }

  stepperIndexChange(event:any){
    setTimeout(() => {this.myStepper.selectedIndex =event;}, 1);
    console.log(event);

}

btnContractInfo(){
  if(this.childPolicyMngpolicyViewautoContractComponent){
    this.childPolicyMngpolicyViewautoContractComponent.fnContractInfo();
  }
}

btnSubscriberInfo(){
  if(this.childPolicyMngpolicyViewautoSubscriberComponent){
    this.childPolicyMngpolicyViewautoSubscriberComponent.fnSubscriberInfo();
  }
}

btnVehicleInfo(){
  if(this.childPolicyMngpolicyViewautoVehicleComponent){
    this.childPolicyMngpolicyViewautoVehicleComponent.fnVehicleInfo();
  }

  this.childPolicyMngpolicyViewautoSummaryComponent.onsteppernext();

}

btnSummarySubmit(){
  if(this.childPolicyMngpolicyViewautoSummaryComponent){
    this.childPolicyMngpolicyViewautoSummaryComponent.fnSummarySubmit();
  }
}

}
