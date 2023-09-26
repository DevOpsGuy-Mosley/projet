import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewbenfAddpopupComponent } from './policy-mngpolicy-viewbenf-addpopup.component';

describe('PolicyMngpolicyViewbenfAddpopupComponent', () => {
  let component: PolicyMngpolicyViewbenfAddpopupComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewbenfAddpopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewbenfAddpopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewbenfAddpopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
