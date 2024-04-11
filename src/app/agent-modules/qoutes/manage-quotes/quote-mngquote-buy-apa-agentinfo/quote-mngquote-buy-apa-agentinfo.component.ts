import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import { AfterViewInit, Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-buy-apa-agentinfo",
  templateUrl: "./quote-mngquote-buy-apa-agentinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-apa-agentinfo.component.scss"],
})
export class QuoteMngquoteBuyApaAgentinfoComponent implements AfterViewInit {
  @Input() quoteApaSteperForms: FormGroup;

  agentDtls: UserModule;

  constructor(private userService: UserService) {}

  ngAfterViewInit(): void {
    this.agentDtls = this.userService.getUserInfos();
    setTimeout(() => {
      this.initializeForm();
    });
  }

  private initializeForm() {
    this.quoteApaSteperForms?.get("agentInfoForms")?.patchValue({
      agentcodeFormControl: this.agentDtls.codedp ?? "",
    });
  }
}
