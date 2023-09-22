import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimMngclaimInitactiveAccdntComponent } from './claim-mngclaim-initactive-accdnt.component';

describe('ClaimMngclaimInitactiveAccdntComponent', () => {
  let component: ClaimMngclaimInitactiveAccdntComponent;
  let fixture: ComponentFixture<ClaimMngclaimInitactiveAccdntComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClaimMngclaimInitactiveAccdntComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimInitactiveAccdntComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
