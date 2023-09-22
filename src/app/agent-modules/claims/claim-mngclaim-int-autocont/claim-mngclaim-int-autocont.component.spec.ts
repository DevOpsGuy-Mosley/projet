import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimMngclaimIntAutocontComponent } from './claim-mngclaim-int-autocont.component';

describe('ClaimMngclaimIntAutocontComponent', () => {
  let component: ClaimMngclaimIntAutocontComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntAutocontComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClaimMngclaimIntAutocontComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimIntAutocontComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
