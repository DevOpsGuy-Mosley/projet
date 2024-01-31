import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PunctualpayStepperComponent } from "./punctualpay-stepper.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { PunctualpayServiceService } from "&app/agent-modules/services/punctualpay-service.service";

describe("PunctualpayStepperComponent", () => {
  let component: PunctualpayStepperComponent;
  let fixture: ComponentFixture<PunctualpayStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PunctualpayStepperComponent],
      providers: [InfoserviceServiceService, PunctualpayServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PunctualpayStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
