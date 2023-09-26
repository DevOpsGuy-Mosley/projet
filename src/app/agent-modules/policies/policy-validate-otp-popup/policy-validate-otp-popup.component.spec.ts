import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyValidateOtpPopupComponent } from './policy-validate-otp-popup.component';

describe('PolicyValidateOtpPopupComponent', () => {
  let component: PolicyValidateOtpPopupComponent;
  let fixture: ComponentFixture<PolicyValidateOtpPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyValidateOtpPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyValidateOtpPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
