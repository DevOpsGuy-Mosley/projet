import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadsViewleadComponent } from './leads-viewlead.component';

describe('LeadsViewleadComponent', () => {
  let component: LeadsViewleadComponent;
  let fixture: ComponentFixture<LeadsViewleadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeadsViewleadComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsViewleadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
