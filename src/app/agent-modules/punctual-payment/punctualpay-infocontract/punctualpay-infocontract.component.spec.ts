import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PunctualpayInfocontractComponent } from './punctualpay-infocontract.component';

describe('PunctualpayInfocontractComponent', () => {
  let component: PunctualpayInfocontractComponent;
  let fixture: ComponentFixture<PunctualpayInfocontractComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PunctualpayInfocontractComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PunctualpayInfocontractComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
