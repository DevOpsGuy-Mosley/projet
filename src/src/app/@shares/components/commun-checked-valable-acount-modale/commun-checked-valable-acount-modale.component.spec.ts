import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunCheckedValableAcountModaleComponent } from './commun-checked-valable-acount-modale.component';

describe('CommunCheckedValableAcountModaleComponent', () => {
  let component: CommunCheckedValableAcountModaleComponent;
  let fixture: ComponentFixture<CommunCheckedValableAcountModaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunCheckedValableAcountModaleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CommunCheckedValableAcountModaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
