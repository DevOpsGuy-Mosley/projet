import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteViewSolidasComponent } from './quote-mngquote-view-solidas.component';

describe('QuoteMngquoteViewSolidasComponent', () => {
  let component: QuoteMngquoteViewSolidasComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewSolidasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteViewSolidasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewSolidasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
