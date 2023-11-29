import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifecontMdfyOthersComponent } from "./policy-mngpolicy-viewlifecont-mdfy-others.component";

describe("PolicyMngpolicyViewlifecontMdfyOthersComponent", () => {
  let component: PolicyMngpolicyViewlifecontMdfyOthersComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifecontMdfyOthersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifecontMdfyOthersComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewlifecontMdfyOthersComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
