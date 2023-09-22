import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimMngclaimViewComponent } from './claim-mngclaim-view.component';

describe('ClaimMngclaimViewComponent', () => {
  let component: ClaimMngclaimViewComponent;
  let fixture: ComponentFixture<ClaimMngclaimViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClaimMngclaimViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
