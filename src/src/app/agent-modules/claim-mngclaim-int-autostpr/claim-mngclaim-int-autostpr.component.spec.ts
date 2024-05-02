import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimIntAutostprComponent } from "./claim-mngclaim-int-autostpr.component";
import { MessageService } from "primeng/api";
import { InfoserviceServiceService } from "../services/infoservice-service.service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CdkStepperModule } from "@angular/cdk/stepper";
import { ClaimMngclaimIntAutocontComponent } from "../claims/claim-mngclaim-int-autocont/claim-mngclaim-int-autocont.component";
import { ClaimMngclaimIntAutopsnlComponent } from "../claims/claim-mngclaim-int-autopsnl/claim-mngclaim-int-autopsnl.component";
import { ClaimMngclaimIntAutoacdntComponent } from "../claims/claim-mngclaim-int-autoacdnt/claim-mngclaim-int-autoacdnt.component";

describe("ClaimMngclaimIntAutostprComponent", () => {
  let component: ClaimMngclaimIntAutostprComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntAutostprComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        ClaimMngclaimIntAutostprComponent,
        ClaimMngclaimIntAutocontComponent,
        ClaimMngclaimIntAutopsnlComponent,
        ClaimMngclaimIntAutoacdntComponent,
      ],
      providers: [InfoserviceServiceService, MessageService],
      imports: [SharedTestingModules, CdkStepperModule, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimIntAutostprComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
