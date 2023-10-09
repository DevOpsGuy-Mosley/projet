import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteViewEtudesComponent } from './quote-mngquote-view-etudes.component';

describe('QuoteMngquoteViewEtudesComponent', () => {
  let component: QuoteMngquoteViewEtudesComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewEtudesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteViewEtudesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewEtudesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
