import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadsOtpFailurepopupComponent } from './leads-otp-failurepopup.component';

describe('LeadsOtpFailurepopupComponent', () => {
  let component: LeadsOtpFailurepopupComponent;
  let fixture: ComponentFixture<LeadsOtpFailurepopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeadsOtpFailurepopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsOtpFailurepopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
