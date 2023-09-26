import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewstprProtectaComponent } from './policy-mngpolicy-viewstpr-protecta.component';

describe('PolicyMngpolicyViewstprProtectaComponent', () => {
  let component: PolicyMngpolicyViewstprProtectaComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprProtectaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewstprProtectaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewstprProtectaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
