import { BreakpointObserver } from "@angular/cdk/layout";
import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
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

interface EventItemClick {
  item: { label: string | undefined };
}

@Component({
  selector: "app-headerbar",
  templateUrl: "./headerbar.component.html",
  styleUrls: ["./headerbar.component.scss"],
})
export class HeaderbarComponent implements OnInit, AfterViewInit {
  @Output() toggleSideBarEvt: EventEmitter<boolean> = new EventEmitter();
  @Input() sideBarOpen: boolean;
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

    this.handleRouteEvent();

    this.handleTranslated();
  }

  handleTranslated() {
    this.navService.currentMessage.subscribe(
      (message: string) => (this.viewnavBtn = message),
    );

    this.slctdLang = localStorage.getItem("lang") || "fr";

    if (this.slctdLang === "en") {
      this.languageSlected = "EN";
    } else {
      this.languageSlected = "FR";
    }
  }

  handleRouteEvent() {
    const url = window.location.href;
    this.setupItems.call(this, url);

    // Subscribe to router events
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        const url = window.location.href;
        this.setupItems.call(this, url);
      });
  }

  setupItems(url: string) {
    const arrurl = url.split("/");
    this.items = [{ label: this.processUrlSegment.call(this, arrurl[3]) }];
    for (let i = 4; i < arrurl.length; i++) {
      this.items.push({
        label: this.processUrlSegment.call(this, arrurl[i]),
      });
    }
    if (this.items.length > 3 && this.sideBarOpen) {
      const lastItems = this.items.length - 3;

      this.observer
        .observe(["(max-width:1143px)"])
        .subscribe((res: { matches: any }) => {
          let itemSlice: MenuItem[] = [];
          const lastValue = this.items;
          if (res.matches) {
            itemSlice = this.items.slice(0, -lastItems);
          }

          this.items = itemSlice.length !== 0 ? itemSlice : lastValue;
        });
    } else if (this.sideBarOpen && this.items.length === 3) {
      this.observer
        .observe(["(max-width:930px)"])
        .subscribe((res: { matches: any }) => {
          let itemSlice: MenuItem[] = [];
          const lastValue = this.items;

          if (res.matches) {
            itemSlice = this.items.slice(0, -1);
          }
          this.items = itemSlice.length !== 0 ? itemSlice : lastValue;
        });
    }
  }

  processUrlSegment(segment: string) {
    const baseUrl = segment.split("?")[0];
    // Remove everything after the ';'
    const cleanedUrl = baseUrl.replace(/;.*$|[?%][^?%]*$/, "");
    return this.translate.instant(cleanedUrl);
  }

  itemClick(event: any, items: MenuItem[]) {
    const itemsLength = this.items.length;

    if (Number(this.items[itemsLength - 1].label)) {
      if (event.item.label !== this.items[itemsLength - 2].label) {
        const arrurlSplit = this.removeInvalidCharacters();
        const navigateToUrl = this.buildNavigateUrl(event, items, arrurlSplit);
        this.router.navigate([navigateToUrl]);
      }
    } else {
      const arrurlSplit = this.removeInvalidCharacters();
      const navigateToUrl = this.buildNavigateUrl(event, items, arrurlSplit);
      this.router.navigate([navigateToUrl]);
    }
  }

  removeInvalidCharacters(): string[] {
    const url = window.location.href;
    const arrurl = url.split("/");
    return arrurl.map((value) => value.replace(/;.*$|[?%][^?%]*$/, ""));
  }

  buildNavigateUrl(
    event: EventItemClick,
    items: MenuItem[],
    arrurlSplit: string[],
  ): string {
    let navigateToUrl = "";
    let concatedCount = 0;
    const itemsWithOptions = (items || []).map((item) => ({
      ...item,
      routerLinkActiveOptions: { exact: true },
    }));

    itemsWithOptions.forEach((element, index) => {
      if (element.label === event.item.label) {
        for (let i = 3; i < arrurlSplit.length; i++) {
          if (index > concatedCount) {
            navigateToUrl = `${navigateToUrl.concat(arrurlSplit[i])}/`;
          } else if (index === concatedCount) {
            navigateToUrl = `${navigateToUrl.concat(arrurlSplit[i])}`;
          }

          concatedCount += 1;
        }
      }
    });
    return navigateToUrl;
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
      this.observer
        .observe(["(max-width:800px)"])
        .subscribe((res: { matches: any }) => {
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
}
