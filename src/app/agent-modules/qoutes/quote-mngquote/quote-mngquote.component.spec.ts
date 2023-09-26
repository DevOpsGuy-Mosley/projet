import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteComponent } from './quote-mngquote.component';

describe('QuoteMngquoteComponent', () => {
  let component: QuoteMngquoteComponent;
  let fixture: ComponentFixture<QuoteMngquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
