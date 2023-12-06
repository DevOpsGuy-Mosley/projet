import { BreakpointObserver } from "@angular/cdk/layout";
import { AfterViewInit, Component, OnInit } from "@angular/core";
import { NavbarServiceService } from "../../agent-modules/services/navbar-service.service";
import { BasicLoaderService } from "../../interceptor/basic-loader.service";
import { TranslationService } from "src/app/@core/utils";

@Component({
  selector: "app-agent-login-headerbar",
  templateUrl: "./agent-login-headerbar.component.html",
  styleUrls: ["./agent-login-headerbar.component.scss"],
})
export class AgentLoginHeaderbarComponent implements OnInit, AfterViewInit {
  viewnavBtn: string | undefined;
  lag: Language[] | undefined;
  slctdLang = "";
  languageSlected: string | undefined;

  constructor(
    private navService: NavbarServiceService,
    private observer: BreakpointObserver,
    public loaderSrvice: BasicLoaderService,
    private translationService: TranslationService
  ) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
    this.navService.currentMessage.subscribe(
      (message) => (this.viewnavBtn = message)
    );
    this.slctdLang = localStorage.getItem("lang") || "en";
    if (this.slctdLang == "en") {
      this.languageSlected = "EN";
    } else {
      this.languageSlected = "FR";
    }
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
}

export interface Language {
  label: string;
  value: string;
}
