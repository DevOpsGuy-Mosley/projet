import { MotorTotalValuse } from "&app/agent-modules/models";
import { Component, Input, OnInit } from "@angular/core";
import { MatCheckboxChange } from "@angular/material/checkbox";

@Component({
  selector: "app-guarantiees-included-view",
  templateUrl: "./guarantiees-included-view.component.html",
  styleUrls: ["./guarantiees-included-view.component.scss"],
})
export class GuarantieesIncludedViewComponent implements OnInit {
  @Input() totalValuseSlected: MotorTotalValuse;
  constructor() {}

  ngOnInit(): void {}

  chckTheftChange(event: MatCheckboxChange) {
    console.log(event);
  }

  chckBoxFireChange(event: MatCheckboxChange) {
    console.log(event);
  }
}
