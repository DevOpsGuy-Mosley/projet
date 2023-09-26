import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewprotectaBenfComponent } from './policy-mngpolicy-viewprotecta-benf.component';

describe('PolicyMngpolicyViewprotectaBenfComponent', () => {
  let component: PolicyMngpolicyViewprotectaBenfComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewprotectaBenfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewprotectaBenfComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewprotectaBenfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
