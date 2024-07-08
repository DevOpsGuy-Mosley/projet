import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentDashboardComponent } from "./agent-dashboard.component";
import { TranslationService } from "&app/@core/utils";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { AgentpoliciesServiceService } from "../../services/agentpolicies-service.service";
import { ChartModule } from "primeng/chart";

describe("AgentDashboardComponent", () => {
  let component: AgentDashboardComponent;
  let fixture: ComponentFixture<AgentDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentDashboardComponent],
      providers: [
        AgentpoliciesServiceService,
        { provide: AuthService, useValue: {} },
        TranslationService,
      ],
      imports: [SharedTestingModules, ChartModule, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
