import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CstmzoneCstmpayatagentOtpComponent } from './cstmzone-cstmpayatagent-otp.component';

describe('CstmzoneCstmpayatagentOtpComponent', () => {
  let component: CstmzoneCstmpayatagentOtpComponent;
  let fixture: ComponentFixture<CstmzoneCstmpayatagentOtpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CstmzoneCstmpayatagentOtpComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmpayatagentOtpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
