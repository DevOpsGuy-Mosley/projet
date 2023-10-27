import { UserService } from '&app/@core/services/user-service';
import { UserModule } from '&app/@shares';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-quote-mngquote-buy-auto-agentinfo',
  templateUrl: './quote-mngquote-buy-auto-agentinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-auto-agentinfo.component.scss']
})
export class QuoteMngquoteBuyAutoAgentinfoComponent implements OnInit {
  hideRequired: boolean = true;
  agentDtls:UserModule

  fgrpBuyAgentInfo=this.formBuilder.group({
    txtAgentcode: new FormControl (''),
  });
  constructor(
    private formBuilder: FormBuilder,
    private userService: UserService) { }

  ngOnInit(): void {
    this.agentDtls = this.userService.getUserInfos()
    this.fgrpBuyAgentInfo.patchValue({
      // txtAgentcode:this.agentDtls.codedp
  });
  
}

}
