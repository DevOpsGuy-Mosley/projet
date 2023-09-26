import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewprotectaSubsComponent } from './policy-mngpolicy-viewprotecta-subs.component';

describe('PolicyMngpolicyViewprotectaSubsComponent', () => {
  let component: PolicyMngpolicyViewprotectaSubsComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewprotectaSubsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewprotectaSubsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewprotectaSubsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
