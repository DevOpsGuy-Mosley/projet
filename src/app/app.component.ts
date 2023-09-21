import { Component } from '@angular/core';
import { TranslationService } from './@core/utils';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})

export class AppComponent {
  title = 'diapazon-agentportal';
  constructor( private translationService: TranslationService) {
    this.translationService.handleTranslation();
  }
}
