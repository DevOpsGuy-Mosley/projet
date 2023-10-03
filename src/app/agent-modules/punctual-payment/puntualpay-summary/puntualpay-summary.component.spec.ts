import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PuntualpaySummaryComponent } from './puntualpay-summary.component';

describe('PuntualpaySummaryComponent', () => {
  let component: PuntualpaySummaryComponent;
  let fixture: ComponentFixture<PuntualpaySummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PuntualpaySummaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PuntualpaySummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
