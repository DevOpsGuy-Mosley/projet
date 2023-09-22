import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimMngclaimInitactiveContComponent } from './claim-mngclaim-initactive-cont.component';

describe('ClaimMngclaimInitactiveContComponent', () => {
  let component: ClaimMngclaimInitactiveContComponent;
  let fixture: ComponentFixture<ClaimMngclaimInitactiveContComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClaimMngclaimInitactiveContComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimInitactiveContComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
