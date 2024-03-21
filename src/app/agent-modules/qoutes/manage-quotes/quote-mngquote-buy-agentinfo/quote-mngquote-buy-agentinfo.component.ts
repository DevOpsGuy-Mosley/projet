import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import { AfterViewInit, Component, Input, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-buy-agentinfo",
  templateUrl: "./quote-mngquote-buy-agentinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-agentinfo.component.scss"],
})
export class QuoteMngquoteBuyAgentinfoComponent implements AfterViewInit {
  @Input() quoteManagerSteperForms: FormGroup;

  agentDtls: UserModule;

  constructor(private userService: UserService) {}

  ngAfterViewInit() {
    this.initializeForm();
  }

  initializeForm() {
    if (this.userService.getUserInfos().codedp !== "") {
      this.agentDtls = this.userService.getUserInfos();
    }
    this.quoteManagerSteperForms?.get("agentInfoForms")?.patchValue({
      agentcode: this.agentDtls?.codedp ?? "",
    });
  }

  fnAgentInfo() {
    this.quoteManagerSteperForms
      ?.get("agentInfoForms")
      ?.get("agentcode")
      ?.markAsTouched();
    this.quoteManagerSteperForms
      ?.get("agentInfoForms")
      ?.get("agentcode")
      ?.updateValueAndValidity();
  }
}
