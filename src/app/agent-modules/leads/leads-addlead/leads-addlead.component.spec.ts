import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadsAddleadComponent } from './leads-addlead.component';

describe('LeadsAddleadComponent', () => {
  let component: LeadsAddleadComponent;
  let fixture: ComponentFixture<LeadsAddleadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeadsAddleadComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsAddleadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
