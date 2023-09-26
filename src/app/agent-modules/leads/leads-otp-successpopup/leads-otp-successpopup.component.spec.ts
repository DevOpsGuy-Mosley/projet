import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadsOtpSuccesspopupComponent } from './leads-otp-successpopup.component';

describe('LeadsOtpSuccesspopupComponent', () => {
  let component: LeadsOtpSuccesspopupComponent;
  let fixture: ComponentFixture<LeadsOtpSuccesspopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeadsOtpSuccesspopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsOtpSuccesspopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
