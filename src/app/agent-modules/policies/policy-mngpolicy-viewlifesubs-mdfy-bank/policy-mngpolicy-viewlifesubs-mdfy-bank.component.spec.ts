import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifesubsMdfyBankComponent } from "./policy-mngpolicy-viewlifesubs-mdfy-bank.component";

describe("PolicyMngpolicyViewlifesubsMdfyBankComponent", () => {
  let component: PolicyMngpolicyViewlifesubsMdfyBankComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifesubsMdfyBankComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifesubsMdfyBankComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewlifesubsMdfyBankComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
