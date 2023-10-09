import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuystprAutoComponent } from './quote-mngquote-buystpr-auto.component';

describe('QuoteMngquoteBuystprAutoComponent', () => {
  let component: QuoteMngquoteBuystprAutoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuystprAutoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuystprAutoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuystprAutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
