import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewautoSubscriberComponent } from "./policy-mngpolicy-viewauto-subscriber.component";

describe("PolicyMngpolicyViewautoSubscriberComponent", () => {
  let component: PolicyMngpolicyViewautoSubscriberComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewautoSubscriberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewautoSubscriberComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewautoSubscriberComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
