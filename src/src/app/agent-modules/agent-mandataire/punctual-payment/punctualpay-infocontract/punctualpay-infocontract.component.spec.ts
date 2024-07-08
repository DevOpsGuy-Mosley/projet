import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PunctualpayInfocontractComponent } from "./punctualpay-infocontract.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { PunctualpayServiceService } from "&app/agent-modules/services/punctualpay-service.service";

describe("PunctualpayInfocontractComponent", () => {
  let component: PunctualpayInfocontractComponent;
  let fixture: ComponentFixture<PunctualpayInfocontractComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PunctualpayInfocontractComponent],
      providers: [PunctualpayServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PunctualpayInfocontractComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
