import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BasicLoaderService } from './interceptor/basic-loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'diapazon-agentportal';
  constructor(
    public translationService: TranslateService,
    public loaderSrvice: BasicLoaderService,
    private router: Router
  ) {
    this.translationService.setDefaultLang('en');
    const lang = localStorage.getItem('lang') || 'en';
    console.warn(lang);
    this.translationService.use(lang);
    document.documentElement.lang = lang;
    //  sessionStorage.setItem('agentdetails',JSON.stringify(this.representativeAgentDto));

    const str = localStorage.getItem('agentdetails') || 'empty';
    const strSe = sessionStorage.getItem('agentdetails') || 'empty';

    if (str != 'empty') {
      sessionStorage.setItem('agentdetails', str);
      localStorage.removeItem('agentdetails');
      // this.router.navigate(['Login']);
    } else if (strSe != 'empty') {
      sessionStorage.setItem('agentdetails', strSe);
    } else {
      this.router.navigate(['Login']);
    }
  }
}
