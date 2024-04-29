import { ComponentFixture, TestBed } from "@angular/core/testing";

import { HeaderbarComponent } from "./headerbar.component";
import { TokenStorageService } from "&app/@core/services";
import { UserService } from "&app/@core/services/user-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { BreakpointObserver } from "@angular/cdk/layout";
import { TranslateService } from "@ngx-translate/core";
import { NavbarServiceService } from "../services/navbar-service.service";
import { BreadcrumbModule } from "primeng/breadcrumb";

describe("HeaderbarComponent", () => {
  let component: HeaderbarComponent;
  let fixture: ComponentFixture<HeaderbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HeaderbarComponent],
      providers: [
        TranslateService,
        BreakpointObserver,
        NavbarServiceService,
        BasicLoaderService,
        TokenStorageService,
        UserService,
        AuthService,
      ],
      imports: [SharedTestingModules, BreadcrumbModule, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HeaderbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
