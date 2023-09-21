import { Component, OnInit } from '@angular/core';
import { TranslationService } from 'src/app/@core/utils';

@Component({
  selector: 'app-agent-login-activation-warn-popup',
  templateUrl: './agent-login-activation-warn-popup.component.html',
  styleUrls: ['./agent-login-activation-warn-popup.component.scss']
})
export class AgentLoginActivationWarnPopupComponent implements OnInit {

  constructor( private translationService: TranslationService) { }

  ngOnInit(): void {
    this.translationService.handleTranslation();
  }

}
