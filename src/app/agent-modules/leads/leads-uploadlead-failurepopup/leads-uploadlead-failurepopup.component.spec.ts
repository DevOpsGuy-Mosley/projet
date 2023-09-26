import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadsUploadleadFailurepopupComponent } from './leads-uploadlead-failurepopup.component';

describe('LeadsUploadleadFailurepopupComponent', () => {
  let component: LeadsUploadleadFailurepopupComponent;
  let fixture: ComponentFixture<LeadsUploadleadFailurepopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeadsUploadleadFailurepopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsUploadleadFailurepopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
