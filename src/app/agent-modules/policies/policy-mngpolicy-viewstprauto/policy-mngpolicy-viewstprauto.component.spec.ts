import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewstprautoComponent } from './policy-mngpolicy-viewstprauto.component';

describe('PolicyMngpolicyViewstprautoComponent', () => {
  let component: PolicyMngpolicyViewstprautoComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprautoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewstprautoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewstprautoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
