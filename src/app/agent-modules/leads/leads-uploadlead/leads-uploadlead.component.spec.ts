import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadsUploadleadComponent } from './leads-uploadlead.component';

describe('LeadsUploadleadComponent', () => {
  let component: LeadsUploadleadComponent;
  let fixture: ComponentFixture<LeadsUploadleadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeadsUploadleadComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsUploadleadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
