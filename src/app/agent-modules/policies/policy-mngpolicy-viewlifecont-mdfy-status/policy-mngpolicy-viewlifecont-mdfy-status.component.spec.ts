import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifecontMdfyStatusComponent } from "./policy-mngpolicy-viewlifecont-mdfy-status.component";

describe("PolicyMngpolicyViewlifecontMdfyStatusComponent", () => {
  let component: PolicyMngpolicyViewlifecontMdfyStatusComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifecontMdfyStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifecontMdfyStatusComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewlifecontMdfyStatusComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
