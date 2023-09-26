import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadsUploadleadSuccesspopupComponent } from './leads-uploadlead-successpopup.component';

describe('LeadsUploadleadSuccesspopupComponent', () => {
  let component: LeadsUploadleadSuccesspopupComponent;
  let fixture: ComponentFixture<LeadsUploadleadSuccesspopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeadsUploadleadSuccesspopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsUploadleadSuccesspopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
