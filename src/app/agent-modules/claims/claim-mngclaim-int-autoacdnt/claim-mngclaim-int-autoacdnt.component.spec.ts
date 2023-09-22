import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimMngclaimIntAutoacdntComponent } from './claim-mngclaim-int-autoacdnt.component';

describe('ClaimMngclaimIntAutoacdntComponent', () => {
  let component: ClaimMngclaimIntAutoacdntComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntAutoacdntComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClaimMngclaimIntAutoacdntComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimIntAutoacdntComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
