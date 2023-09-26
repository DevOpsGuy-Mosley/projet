import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteViewApaComponent } from './quote-mngquote-view-apa.component';

describe('QuoteMngquoteViewApaComponent', () => {
  let component: QuoteMngquoteViewApaComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewApaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteViewApaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewApaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
