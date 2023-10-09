import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuystprEtudesComponent } from './quote-mngquote-buystpr-etudes.component';

describe('QuoteMngquoteBuystprEtudesComponent', () => {
  let component: QuoteMngquoteBuystprEtudesComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuystprEtudesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuystprEtudesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuystprEtudesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
