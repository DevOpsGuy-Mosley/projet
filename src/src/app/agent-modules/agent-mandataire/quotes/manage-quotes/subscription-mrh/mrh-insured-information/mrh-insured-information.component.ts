import { PERSONAL_TITLE } from "&app/@shares/constants";
import { SelectValues } from "&app/agent-modules/models";
import { Component, Input, OnInit, TrackByFunction } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-mrh-insured-information",
  templateUrl: "./mrh-insured-information.component.html",
  styleUrls: ["./mrh-insured-information.component.scss"],
})
export class MrhInsuredInformationComponent implements OnInit {
  @Input() subscriptionSteperForms: FormGroup;

  personalTitle = PERSONAL_TITLE;

  constructor() {}

  ngOnInit(): void {}

  handleTitleTrackBy: TrackByFunction<SelectValues> = (_, value) => value.value;
}
