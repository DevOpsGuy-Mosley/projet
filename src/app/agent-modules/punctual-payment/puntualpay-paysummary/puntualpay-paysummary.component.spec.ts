import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PuntualpayPaysummaryComponent } from './puntualpay-paysummary.component';

describe('PuntualpayPaysummaryComponent', () => {
  let component: PuntualpayPaysummaryComponent;
  let fixture: ComponentFixture<PuntualpayPaysummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PuntualpayPaysummaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PuntualpayPaysummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
