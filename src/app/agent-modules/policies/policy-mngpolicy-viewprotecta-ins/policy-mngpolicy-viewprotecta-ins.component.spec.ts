import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewprotectaInsComponent } from './policy-mngpolicy-viewprotecta-ins.component';

describe('PolicyMngpolicyViewprotectaInsComponent', () => {
  let component: PolicyMngpolicyViewprotectaInsComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewprotectaInsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewprotectaInsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewprotectaInsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
