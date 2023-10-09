import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteLifeconcludepopupComponent } from './quote-mngquote-lifeconcludepopup.component';

describe('QuoteMngquoteLifeconcludepopupComponent', () => {
  let component: QuoteMngquoteLifeconcludepopupComponent;
  let fixture: ComponentFixture<QuoteMngquoteLifeconcludepopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteLifeconcludepopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteLifeconcludepopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
