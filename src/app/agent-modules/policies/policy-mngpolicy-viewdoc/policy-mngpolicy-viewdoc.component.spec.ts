import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewdocComponent } from './policy-mngpolicy-viewdoc.component';

describe('PolicyMngpolicyViewdocComponent', () => {
  let component: PolicyMngpolicyViewdocComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewdocComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewdocComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewdocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
