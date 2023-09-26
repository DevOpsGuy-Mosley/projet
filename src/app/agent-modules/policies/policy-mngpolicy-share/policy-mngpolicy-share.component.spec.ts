import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyShareComponent } from './policy-mngpolicy-share.component';

describe('PolicyMngpolicyShareComponent', () => {
  let component: PolicyMngpolicyShareComponent;
  let fixture: ComponentFixture<PolicyMngpolicyShareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyShareComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyShareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
