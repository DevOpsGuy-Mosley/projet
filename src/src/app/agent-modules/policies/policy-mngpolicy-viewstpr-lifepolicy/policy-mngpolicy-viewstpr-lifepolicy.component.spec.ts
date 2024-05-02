import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewstprLifepolicyComponent } from "./policy-mngpolicy-viewstpr-lifepolicy.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { PolicyMngpolicyViewlifecontComponent } from "../policy-mngpolicy-viewlifecont/policy-mngpolicy-viewlifecont.component";
import { PolicyMngpolicyViewlifesubsComponent } from "../policy-mngpolicy-viewlifesubs/policy-mngpolicy-viewlifesubs.component";
import { PolicyMngpolicyViewlifeinsComponent } from "../policy-mngpolicy-viewlifeins/policy-mngpolicy-viewlifeins.component";
import { PolicyMngpolicyViewlifebenfComponent } from "../policy-mngpolicy-viewlifebenf/policy-mngpolicy-viewlifebenf.component";
import { PolicyMngpolicyViewlifesummaryComponent } from "../policy-mngpolicy-viewlifesummary/policy-mngpolicy-viewlifesummary.component";

describe("PolicyMngpolicyViewstprLifepolicyComponent", () => {
  let component: PolicyMngpolicyViewstprLifepolicyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprLifepolicyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        PolicyMngpolicyViewstprLifepolicyComponent,
        PolicyMngpolicyViewlifecontComponent,
        PolicyMngpolicyViewlifesubsComponent,
        PolicyMngpolicyViewlifeinsComponent,
        PolicyMngpolicyViewlifebenfComponent,
        PolicyMngpolicyViewlifesummaryComponent,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewstprLifepolicyComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
