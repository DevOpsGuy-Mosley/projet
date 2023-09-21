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

@Component({
  selector: 'app-agent-modules',
  templateUrl: './agent-modules.component.html',
  styleUrls: ['./agent-modules.component.scss'],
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
    private productdetailsServiceService: ProductdetailsServiceService
  ) {
  }

  async ngOnInit(): Promise<void> {
    this.translationService.handleTranslation();

    if (sessionStorage.getItem('agentdetails') != null) {
     sessionStorage.getItem('agentdetails') || '';
      await this.productdetailsServiceService
        .GetPdtDetails()
        .subscribe(async (data) => {
          this.dMWAllProductsDetailsResp = data;

          if (this.dMWAllProductsDetailsResp.apiStatus) {
            sessionStorage.setItem(
              'bankddndtls',
              JSON.stringify(
                this.dMWAllProductsDetailsResp.dMWAllProductsDetails
              )
            );
            sessionStorage.setItem(
              'pdtbnkdtls',
              JSON.stringify(this.productCatalog)
            );
          }
        });
    } else {
      this.router.navigate(['Login']);
    }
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
