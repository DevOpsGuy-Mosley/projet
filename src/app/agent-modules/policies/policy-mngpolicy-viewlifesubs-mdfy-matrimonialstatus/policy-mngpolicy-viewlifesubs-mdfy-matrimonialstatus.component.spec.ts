import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent } from "./policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus.component";

describe("PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent", () => {
  let component: PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
