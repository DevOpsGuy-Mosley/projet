import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { Router } from '@angular/router';
import {
  DMWAllProductsDetailsResp,
  DMWProductCatalog,
} from './models/InfoServiceDS';
import { NavbarServiceService } from './services/navbar-service.service';
import { ProductdetailsServiceService } from './services/productdetails-service.service';
import { TranslationService } from '../@core/utils';
import { CookieService } from 'ngx-cookie-service';
// import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-agent-modules',
  templateUrl: './agent-modules.component.html',
  styleUrls: ['./agent-modules.component.scss'],
  providers: [CookieService],
})
export class AgentModulesComponent implements OnInit {
  @ViewChild(MatSidenav)
  sidenav!: MatSidenav;
  sideBarOpen = true;
  productCatalog: DMWProductCatalog[] = [];
  dMWAllProductsDetailsResp: DMWAllProductsDetailsResp;
  
  constructor(
    private observer: BreakpointObserver,
    private navService: NavbarServiceService,
    private translationService: TranslationService,
    private router: Router,
    private productdetailsServiceService: ProductdetailsServiceService,
    private cookieService: CookieService
  ) {}

  async ngOnInit() {
    console.log('cookieService', this.cookieService.get('access_token'))
    this.translationService.handleTranslation(); 
  this.getProducts()
  }

getProducts(){
// if (!!localStorage.getItem('accessToken')) {
  this.productdetailsServiceService
  .GetPdtDetails()
  .subscribe(async (data) => {
    this.dMWAllProductsDetailsResp = data;
  });
// } else {
//   this.router.navigate(['Login']);
// }
}

  ngAfterViewInit() {
    setTimeout(() => {
      this.observer.observe(['(max-width:800px)']).subscribe((res) => {
        if (res.matches) {
          this.sidenav.mode = 'over';
          this.sidenav.close();
          this.sideBarOpen = false;
          this.navService.CurrentNavType = 'over';
        } else {
          this.sidenav.mode = 'side';
          this.sidenav.open();
          this.sideBarOpen = true;
          this.navService.CurrentNavType = 'side';
        }
      });
    }, 0);
  }

  sideBarToggle() {
    this.sideBarOpen = !this.sideBarOpen;
  }

  sideNavBarToggle() {
    this.sideBarOpen = !this.sideBarOpen;
  }
}
