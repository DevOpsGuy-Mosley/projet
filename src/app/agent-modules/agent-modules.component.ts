import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, OnInit, ViewChild,AfterViewInit } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { DMWAllProductsDetailsResp, DMWProductCatalog } from './models/InfoServiceDS';
import { NavbarServiceService } from './services/navbar-service.service';
import { ProductdetailsServiceService } from './services/productdetails-service.service';

@Component({
  selector: 'app-agent-modules',
  templateUrl: './agent-modules.component.html',
  styleUrls: ['./agent-modules.component.scss']
})
export class AgentModulesComponent implements OnInit {

  @ViewChild(MatSidenav)
  sidenav!:MatSidenav;
  sideBarOpen=true;
  productCatalog: DMWProductCatalog[]=[];
  dMWAllProductsDetailsResp:DMWAllProductsDetailsResp;
  constructor(private observer:BreakpointObserver,private navService: NavbarServiceService,public translationService: TranslateService,private router: Router,private productdetailsServiceService:ProductdetailsServiceService) {
    this.translationService.setDefaultLang('en');
    const lang = localStorage.getItem('lang') || 'en';

    this.translationService.use(lang);
    document.documentElement.lang = lang;
  }

  async ngOnInit(): Promise<void> {
    if(sessionStorage.getItem('agentdetails')!=null)
    {
      let str = sessionStorage.getItem('agentdetails' )||'';
      await (this.productdetailsServiceService.GetPdtDetails()).subscribe(async data => {
        this.dMWAllProductsDetailsResp = data;

        if (this.dMWAllProductsDetailsResp.apiStatus) {
          // this.dropdown=this.dMWAllProductsDetailsResp;

          sessionStorage.setItem('bankddndtls', JSON.stringify(this.dMWAllProductsDetailsResp.dMWAllProductsDetails));
          sessionStorage.setItem('pdtbnkdtls', JSON.stringify(this.productCatalog));
          console.log("rr1",this.productCatalog);
          console.log("rr1",this.dMWAllProductsDetailsResp.dMWAllProductsDetails);
        }

      });

    }
    else{
      this.router.navigate(['Login']);
    }

  }


  ngAfterViewInit(){
    setTimeout(() => {
      this.observer.observe(['(max-width:800px)']).subscribe((res)=>{
        if(res.matches){
          this.sidenav.mode='over';
          this.sidenav.close();
          this.sideBarOpen=false;
          this.navService.CurrentNavType='over';
        }
        else{
          this.sidenav.mode='side';
          this.sidenav.open();
          this.sideBarOpen=true;
          this.navService.CurrentNavType='side';
        }
      });
    }, 0);

  }
  sideBarToggle(){
    this.sideBarOpen=!this.sideBarOpen;
   }
  sideNavBarToggle(){
    this.sideBarOpen=!this.sideBarOpen;
  }
}
