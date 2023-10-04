import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { filter } from 'rxjs';
import { BasicLoaderService } from 'src/app/interceptor/basic-loader.service';
import { NavbarServiceService } from '../services/navbar-service.service';
import { JwtService } from '&app/@core/services/jwt-service';
import { UserModels } from '&app/@shares';
import { Language } from '../models/user.models';
import { TokenStorageService } from '&app/@core/services';

@Component({
  selector: 'app-headerbar',
  templateUrl: './headerbar.component.html',
  styleUrls: ['./headerbar.component.scss'],
})
export class HeaderbarComponent implements OnInit {
  @Output() toggleSideBarEvt: EventEmitter<any> = new EventEmitter();
  
  items: MenuItem[];
  home: MenuItem;
  viewnavBtn: string;
  lag: Language[];
  slctdLang: string = '';
  languageSlected: string;
 userInfos:UserModels

  constructor(
    private translate: TranslateService,
    private router: Router,
    private observer: BreakpointObserver,
    private navService: NavbarServiceService,
    public loaderSrvice: BasicLoaderService,
    private jwtService:JwtService,
    private tokenStorageService: TokenStorageService
  ) {}

  ngOnInit(): void {
    const url = window.location.href;
    const arrurl = url.split('/');
    this.items = [{ label: this.translate.instant(arrurl[3]) }];
    for (var i = 4; i < arrurl.length; i++) {
      this.items.push({ label: this.translate.instant(arrurl[i]) });
    }
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        const url = window.location.href;
        const arrurl = url.split('/');
        this.items = [{ label: this.translate.instant(arrurl[3]) }];
        for (let i = 4; i < arrurl.length; i++) {
          this.items.push({ label: this.translate.instant(arrurl[i]) });
        }
      });

    this.navService.currentMessage.subscribe(
      (message) => (this.viewnavBtn = message)
    );
    this.slctdLang = localStorage.getItem('lang') || 'en';
    if (this.slctdLang == 'en') {
      this.languageSlected = 'EN';
    } else {
      this.languageSlected = 'FR';
    }
    this.getUserInfos();
  }

  getUserInfos() {
    this.jwtService.getUserInfos().subscribe((userInfo) => {
      this.userInfos = userInfo
    });
  }

  btnLogout() {
    this.tokenStorageService.removeTokens()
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
          this.navService.changeMessage('visible');
        } else {
        }
      });
    }, 0);
  }

  toggleSideBar() {
    this.toggleSideBarEvt.emit();
    if (this.navService.CurrentNavType == 'over') {
      this.navService.changeMessage('visible');
    } else {
      if (this.navService.currentBtn == 'hidden') {
        this.navService.changeMessage('visible');
      } else {
        this.navService.changeMessage('hidden');
      }
    }
  }
}


