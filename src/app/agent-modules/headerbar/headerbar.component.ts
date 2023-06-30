import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { filter } from 'rxjs';
import { BasicLoaderService } from 'src/app/interceptor/basic-loader.service';
import { NavbarServiceService } from '../services/navbar-service.service';

@Component({
  selector: 'app-headerbar',
  templateUrl: './headerbar.component.html',
  styleUrls: ['./headerbar.component.scss']
})
export class HeaderbarComponent implements OnInit {
  items: MenuItem[];
  home: MenuItem;
  viewnavBtn: string;
  lag: Language[];
  slctdLang: string = '';
  languageSlected: string;
  @Output() toggleSideBarEvt: EventEmitter<any> = new EventEmitter();

  constructor(private translate: TranslateService,private router:Router,private observer: BreakpointObserver, private navService: NavbarServiceService, public loaderSrvice: BasicLoaderService) { }

  ngOnInit(): void {

  var url=window.location.href;
  let arrurl=url.split('/');
  this.items=[{label:this.translate.instant(arrurl[3])}];
  for(var i=4;i<arrurl.length;i++)
  {
    // this.items.push({label: arrurl[i]})
    this.items.push({label: this.translate.instant(arrurl[i])})
  }
  this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(() =>{
  var url=window.location.href;
  let arrurl=url.split('/');
  this.items=[{label:this.translate.instant(arrurl[3])}];
  for(var i=4;i<arrurl.length;i++)
  {
    // this.items.push({label: arrurl[i]})
    this.items.push({label: this.translate.instant(arrurl[i])})
  }});

    this.navService.currentMessage.subscribe(message => this.viewnavBtn = message)
    this.slctdLang = localStorage.getItem('lang') || 'en';
    if (this.slctdLang == 'en') {
      this.languageSlected = 'EN'
    }
    else {
      this.languageSlected = 'FR'
    }
  }

  btnLogout(){
    sessionStorage.removeItem('agentdetails');
  }

  LangChange(lang: string) {
    console.warn(this.slctdLang);
    localStorage.setItem('lang', lang);
    window.location.reload();
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.observer.observe(['(max-width:800px)']).subscribe((res) => {
        if (res.matches) {
          //  this.viewnavBtn = 'visible';
          this.navService.changeMessage('visible');
        }
        else {
        }
      });
    }, 0);

  }
  toggleSideBar() {
    this.toggleSideBarEvt.emit();
    console.warn(this.navService.CurrentNavType);
    if (this.navService.CurrentNavType == 'over') {
      this.navService.changeMessage('visible');
    }
    else {
      if (this.navService.currentBtn == 'hidden') {

        this.navService.changeMessage('visible');
      }
      else {
        this.navService.changeMessage('hidden');
      }
    }

  }
}
export interface Language {
  label: string,
  value: string
}
