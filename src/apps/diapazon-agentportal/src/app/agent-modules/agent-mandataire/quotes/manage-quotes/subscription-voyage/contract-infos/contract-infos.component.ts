import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import {
  VoyageContractInfoForms,
  VoyageContractInfos,
} from "&app/agent-modules/models/azVoyage.module";
import { Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-contract-infos",
  templateUrl: "./contract-infos.component.html",
  styleUrls: ["./contract-infos.component.scss"],
})
export class ContractInfosComponent {
  @Input() subscriptionSteperForms: FormGroup;
  contractInfoForms: FormGroup<VoyageContractInfoForms>;

  @Input() contractInfoFormsDefaultData: VoyageContractInfos;
  constructor(public formateNumbeService: FormateNumbeService) {}
}
