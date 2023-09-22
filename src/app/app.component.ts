import { Component } from '@angular/core';
import { TranslationService } from './@core/utils';

@Component({
  selector: 'app-root',
  template:`<router-outlet></router-outlet>`,
  styleUrls: ['./app.component.scss'],
})

export class AppComponent {
  title = 'diapazon-agentportal';
  constructor( private translationService: TranslationService) {
    this.translationService.handleTranslation();
  }
}
