import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimMngclaimComponent } from './claim-mngclaim.component';

describe('ClaimMngclaimComponent', () => {
  let component: ClaimMngclaimComponent;
  let fixture: ComponentFixture<ClaimMngclaimComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClaimMngclaimComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
