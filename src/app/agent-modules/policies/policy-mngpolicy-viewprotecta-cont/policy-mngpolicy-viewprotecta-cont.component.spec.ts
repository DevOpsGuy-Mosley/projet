import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewprotectaContComponent } from './policy-mngpolicy-viewprotecta-cont.component';

describe('PolicyMngpolicyViewprotectaContComponent', () => {
  let component: PolicyMngpolicyViewprotectaContComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewprotectaContComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewprotectaContComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewprotectaContComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
