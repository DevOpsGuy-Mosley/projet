import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyComponent } from './policy-mngpolicy.component';

describe('PolicyMngpolicyComponent', () => {
  let component: PolicyMngpolicyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
