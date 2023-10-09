import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuystprApaComponent } from './quote-mngquote-buystpr-apa.component';

describe('QuoteMngquoteBuystprApaComponent', () => {
  let component: QuoteMngquoteBuystprApaComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuystprApaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuystprApaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuystprApaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
