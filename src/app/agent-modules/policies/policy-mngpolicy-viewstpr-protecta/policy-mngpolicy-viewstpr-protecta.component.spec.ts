import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewstprProtectaComponent } from "./policy-mngpolicy-viewstpr-protecta.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("PolicyMngpolicyViewstprProtectaComponent", () => {
  let component: PolicyMngpolicyViewstprProtectaComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprProtectaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewstprProtectaComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewstprProtectaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
