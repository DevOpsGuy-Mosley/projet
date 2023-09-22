import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimMngclaimIntAutopsnlComponent } from './claim-mngclaim-int-autopsnl.component';

describe('ClaimMngclaimIntAutopsnlComponent', () => {
  let component: ClaimMngclaimIntAutopsnlComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntAutopsnlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClaimMngclaimIntAutopsnlComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimIntAutopsnlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
