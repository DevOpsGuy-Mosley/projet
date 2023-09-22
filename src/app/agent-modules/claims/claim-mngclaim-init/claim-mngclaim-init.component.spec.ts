import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimMngclaimInitComponent } from './claim-mngclaim-init.component';

describe('ClaimMngclaimInitComponent', () => {
  let component: ClaimMngclaimInitComponent;
  let fixture: ComponentFixture<ClaimMngclaimInitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClaimMngclaimInitComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimInitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
