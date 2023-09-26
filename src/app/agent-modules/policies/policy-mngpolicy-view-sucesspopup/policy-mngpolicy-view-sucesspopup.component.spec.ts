import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewSucesspopupComponent } from './policy-mngpolicy-view-sucesspopup.component';

describe('PolicyMngpolicyViewSucesspopupComponent', () => {
  let component: PolicyMngpolicyViewSucesspopupComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewSucesspopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewSucesspopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewSucesspopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
