import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadsOtpPopupComponent } from './leads-otp-popup.component';

describe('LeadsOtpPopupComponent', () => {
  let component: LeadsOtpPopupComponent;
  let fixture: ComponentFixture<LeadsOtpPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeadsOtpPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsOtpPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
