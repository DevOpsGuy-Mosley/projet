import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimMngclaimViewModifyComponent } from './claim-mngclaim-view-modify.component';

describe('ClaimMngclaimViewModifyComponent', () => {
  let component: ClaimMngclaimViewModifyComponent;
  let fixture: ComponentFixture<ClaimMngclaimViewModifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClaimMngclaimViewModifyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimViewModifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
