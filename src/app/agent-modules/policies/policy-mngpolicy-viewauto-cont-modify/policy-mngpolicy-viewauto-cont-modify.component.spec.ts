import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewautoContModifyComponent } from "./policy-mngpolicy-viewauto-cont-modify.component";

describe("PolicyMngpolicyViewautoContModifyComponent", () => {
  let component: PolicyMngpolicyViewautoContModifyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewautoContModifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewautoContModifyComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewautoContModifyComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
