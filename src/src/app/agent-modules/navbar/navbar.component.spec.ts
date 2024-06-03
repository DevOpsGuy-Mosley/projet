import { ComponentFixture, TestBed } from "@angular/core/testing";

import { NavbarComponent } from "./navbar.component";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { NavbarServiceService } from "../services/navbar-service.service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { TokenStorageService } from "&app/@core/services";
import { MatLegacyChipsModule as MatChipsModule } from "@angular/material/legacy-chips";

describe("NavbarComponent", () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NavbarComponent],
      providers: [NavbarServiceService, AuthService, TokenStorageService],
      imports: [SharedTestingModules, MatChipsModule, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
