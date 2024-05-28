import { BreakpointObserver } from "@angular/cdk/layout";
import {
  AfterViewInit,
  Component,
  EventEmitter,
  OnInit,
  Output,
} from "@angular/core";
import { NavigationEnd, Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { MenuItem } from "primeng/api";
import { filter } from "rxjs";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { NavbarServiceService } from "../services/navbar-service.service";
import { UserModule } from "&app/@shares";
import { Language } from "../models/user.models";
import { TokenStorageService } from "&app/@core/services";
import { UserService } from "&app/@core/services/user-service";
import { AuthService } from "&app/@core/auth/Service/auth.service";

@Component({
  selector: "app-headerbar",
  templateUrl: "./headerbar.component.html",
  styleUrls: ["./headerbar.component.scss"],
})
export class HeaderbarComponent implements OnInit, AfterViewInit {
  @Output() toggleSideBarEvt: EventEmitter<boolean> = new EventEmitter();

  items: MenuItem[];
  home: MenuItem;
  viewnavBtn: string;
  lag: Language[];
  slctdLang = "";
  languageSlected: string;
  userInfos: UserModule;
  isLoading = false;

  constructor(
    private translate: TranslateService,
    private router: Router,
    private observer: BreakpointObserver,
    private navService: NavbarServiceService,
    public loaderSrvice: BasicLoaderService,
    private tokenStorageService: TokenStorageService,
    private userService: UserService,
    private authService: AuthService,
  ) {}

  ngOnInit() {
    this.userInfos = this.userService.getUserInfos();

    const url = window.location.href;
    const arrurl = url.split("/");
    this.items = [{ label: this.translate.instant(arrurl[3].split("?")[0]) }];
    for (let i = 4; i < arrurl.length; i++) {
      this.items.push({
        label: this.translate.instant(arrurl[i].split("?")[0]),
      });
    }

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        const url = window.location.href;
        const arrurl = url.split("/");
        this.items = [
          { label: this.translate.instant(arrurl[3].split("?")[0]) },
        ];
        for (let i = 4; i < arrurl.length; i++) {
          this.items.push({
            label: this.translate.instant(arrurl[i].split("?")[0]),
          });
        }
      });

    this.navService.currentMessage.subscribe(
      (message) => (this.viewnavBtn = message),
    );
    this.slctdLang = localStorage.getItem("lang") || "fr";
    if (this.slctdLang === "en") {
      this.languageSlected = "EN";
    } else {
      this.languageSlected = "FR";
    }
  }

  btnLogout() {
    this.authService.logout();
    this.tokenStorageService.removeTokens();
  }

  LangChange(lang: string) {
    console.warn(this.slctdLang);
    localStorage.setItem("lang", lang);
    window.location.reload();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.observer.observe(["(max-width:800px)"]).subscribe((res) => {
        if (res.matches) {
          this.navService.changeMessage("visible");
        }
      });
    }, 0);
  }

  toggleSideBar() {
    this.toggleSideBarEvt.emit();
    if (this.navService.CurrentNavType === "over") {
      this.navService.changeMessage("visible");
    } else {
      if (this.navService.currentBtn === "hidden") {
        this.navService.changeMessage("visible");
      } else {
        this.navService.changeMessage("hidden");
      }
    }
  }

  itemClick(event: { item: { label: string | undefined } }, items: MenuItem[]) {
    const arrurlSplit = this.removeUnvalibelCharater();
    let navigateToUrl = "";
    let concatedCount = 0;
    const itermUrl = (items || []).map((item) =>
      Object.assign({}, item, {
        routerLinkActiveOptions: { exact: true },
      }),
    );

    itermUrl.forEach((element, index) => {
      if (element.label === event.item.label) {
        for (let i = 3; i < arrurlSplit.length; i++) {
          if (index > concatedCount) {
            navigateToUrl = `${navigateToUrl.concat(arrurlSplit[i])}/`;
          } else if (index === concatedCount) {
            console.log("arrurlSplit[i]", arrurlSplit[i]);
            navigateToUrl = `${navigateToUrl.concat(arrurlSplit[i])}`;
          }
          concatedCount += 1;
        }
      }
    });
    this.router.navigate([navigateToUrl]);
  }

  removeUnvalibelCharater() {
    const url = window.location.href;

    const arrurl = url.split("/");

    return arrurl.map((value) => value.replace(/[?%][^?%]*$/, ""));
  }
}
