import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewcontComponent } from './policy-mngpolicy-viewcont.component';

describe('PolicyMngpolicyViewcontComponent', () => {
  let component: PolicyMngpolicyViewcontComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewcontComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewcontComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewcontComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
