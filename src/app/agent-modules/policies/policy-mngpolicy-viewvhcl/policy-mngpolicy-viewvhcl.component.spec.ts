import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewvhclComponent } from './policy-mngpolicy-viewvhcl.component';

describe('PolicyMngpolicyViewvhclComponent', () => {
  let component: PolicyMngpolicyViewvhclComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewvhclComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewvhclComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewvhclComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
