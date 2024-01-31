import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentModulesComponent } from "./agent-modules.component";
import { TranslationService } from "&app/@core/utils";
import { NavbarServiceService } from "./services/navbar-service.service";
import { ProductdetailsServiceService } from "./services/productdetails-service.service";
import { BreakpointObserver } from "@angular/cdk/layout";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("AgentModulesComponent", () => {
  let component: AgentModulesComponent;
  let fixture: ComponentFixture<AgentModulesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentModulesComponent],
      providers: [
        BreakpointObserver,
        NavbarServiceService,
        TranslationService,
        ProductdetailsServiceService,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentModulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
