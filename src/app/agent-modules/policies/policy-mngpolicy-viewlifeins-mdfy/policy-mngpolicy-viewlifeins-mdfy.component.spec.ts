import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewlifeinsMdfyComponent } from './policy-mngpolicy-viewlifeins-mdfy.component';

describe('PolicyMngpolicyViewlifeinsMdfyComponent', () => {
  let component: PolicyMngpolicyViewlifeinsMdfyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifeinsMdfyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewlifeinsMdfyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewlifeinsMdfyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
