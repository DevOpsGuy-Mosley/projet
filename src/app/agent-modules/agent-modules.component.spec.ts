import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentModulesComponent } from "./agent-modules.component";
import { TranslationService } from "&app/@core/utils";
import { NavbarServiceService } from "./services/navbar-service.service";
import { ProductdetailsServiceService } from "./services/productdetails-service.service";

describe("AgentModulesComponent", () => {
  let component: AgentModulesComponent;
  let fixture: ComponentFixture<AgentModulesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentModulesComponent],
      providers: [
        NavbarServiceService,
        TranslationService,
        ProductdetailsServiceService,
      ],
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
