import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import { Component, Input, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-buy-auto-agentinfo",
  templateUrl: "./quote-mngquote-buy-auto-agentinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-agentinfo.component.scss"]
})
export class QuoteMngquoteBuyAutoAgentinfoComponent implements OnInit {
  hideRequired: boolean = true;
  agentDtls: UserModule;

 
  @Input() quoteAutoSteperForms: FormGroup;

  constructor(
    private userService: UserService
  ) {}

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();
    
    this.quoteAutoSteperForms.get('agentInfoForms')?.patchValue(
      {
        txtAgentcode:this.agentDtls.codedp
      }
    );
  }
}
