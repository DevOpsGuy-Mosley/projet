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
  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: ''
  };

  fgrpBuyAgentInfo=this.formBuilder.group({
    txtAgentcode: new FormControl (''),
  });
  constructor(private formBuilder: FormBuilder) { }

  ngOnInit(): void {

    this.agentDtls=JSON.parse(sessionStorage.getItem('agentdetails') || '' );
    this.fgrpBuyAgentInfo.patchValue({
      txtAgentcode:this.agentDtls.codedp
  });
  
}

}
