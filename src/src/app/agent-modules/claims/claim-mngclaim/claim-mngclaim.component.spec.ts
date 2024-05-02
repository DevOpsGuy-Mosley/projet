import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimComponent } from "./claim-mngclaim.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { DatePipe } from "@angular/common";
import { MessageService } from "primeng/api";

describe("ClaimMngclaimComponent", () => {
  let component: ClaimMngclaimComponent;
  let fixture: ComponentFixture<ClaimMngclaimComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimComponent],
      providers: [DatePipe, InfoserviceServiceService, MessageService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
