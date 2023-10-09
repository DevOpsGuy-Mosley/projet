import { JwtService } from '&app/@core/services/jwt-service';
import { UserModels } from '&app/@shares';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';

@Component({
  selector: 'app-quote-mngquote-buy-auto-agentinfo',
  templateUrl: './quote-mngquote-buy-auto-agentinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-auto-agentinfo.component.scss']
})
export class QuoteMngquoteBuyAutoAgentinfoComponent implements OnInit {
  hideRequired: boolean = true;
  agentDtls:UserModels

  fgrpBuyAgentInfo=this.formBuilder.group({
    txtAgentcode: new FormControl (''),
  });
  constructor(private formBuilder: FormBuilder,private jwtService: JwtService) { }

  ngOnInit(): void {
    this.getUserInfos();
    this.fgrpBuyAgentInfo.patchValue({
      txtAgentcode:this.agentDtls.codedp
  });
  
}

getUserInfos() {
  this.jwtService.getUserInfos().subscribe((userInfo) => {
    this.agentDtls = userInfo;
  });
}
}
