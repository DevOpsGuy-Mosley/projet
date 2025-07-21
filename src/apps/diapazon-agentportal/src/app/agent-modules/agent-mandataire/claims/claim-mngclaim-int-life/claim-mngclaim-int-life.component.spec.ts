import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimIntLifeComponent } from "./claim-mngclaim-int-life.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MessageService } from "primeng/api";
import { AgentpoliciesServiceService } from "../../../services/agentpolicies-service.service";
import { InfoserviceServiceService } from "../../../services/infoservice-service.service";

describe("ClaimMngclaimIntLifeComponent", () => {
  let component: ClaimMngclaimIntLifeComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntLifeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimIntLifeComponent],
      providers: [
        InfoserviceServiceService,
        MessageService,
        AgentpoliciesServiceService,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimIntLifeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
