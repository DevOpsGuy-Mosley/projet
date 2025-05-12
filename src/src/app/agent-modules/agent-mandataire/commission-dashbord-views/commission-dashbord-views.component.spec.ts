import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommissionDashbordViewsComponent } from './commission-dashbord-views.component';

describe('CommissionDashbordViewsComponent', () => {
  let component: CommissionDashbordViewsComponent;
  let fixture: ComponentFixture<CommissionDashbordViewsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommissionDashbordViewsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CommissionDashbordViewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
