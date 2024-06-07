import { Files } from "&app/agent-modules/models/subscriptionDS";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-subscription-forms-content",
  templateUrl: "./subscription-forms-content.component.html",
  styleUrls: ["./subscription-forms-content.component.scss"],
})
export class SubscriptionFormsContentComponent {
  @Input() chapChapForms: FormGroup;
  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();

  quotationselection = "1";
  cubicCapacities = [
    { label: "50", value: "C50" },
    { label: "cubicCapacity_C51_99", value: "C51_99" },
    { label: "cubicCapacity_C100_175", value: "C100_175" },
    { label: "cubicCapacity_C176_350", value: "C176_350" },
    { label: "cubicCapacity_CPLUS350", value: "CPLUS350" },
  ];

  contractDurations = [
    { label: "mnth", value: "MONTHLY", type: "1" },
    { label: "mnth", value: "QUARTERLY", type: "3" },
    { label: "mnth", value: "SEMESTERLY", type: "6" },
    { label: "mnth", value: "YEARLY", type: "12" },
  ];

  filename = "Sélectionnez le fichier";
  file: Files;
  isSubmited = false;

  constructor() {}

  handleTrackBy: TrackByFunction<{ label: string; value: string }> = (
    index,
    status,
  ) => status.value;

  onChange(value: { value: string }) {
    console.log("onchange event", value);
  }

  inpFileChange(event: Event) {
    console.log("upload event", event);
  }

  onPolicyChange(value: string) {
    console.log("on policy change value", value);
  }
  onSubmit() {
    this.isSubmited = true;
    this.aftersubmit.emit(true);
  }
}
