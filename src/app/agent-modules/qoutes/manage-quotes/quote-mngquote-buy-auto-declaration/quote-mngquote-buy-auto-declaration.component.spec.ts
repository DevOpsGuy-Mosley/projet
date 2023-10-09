import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyAutoDeclarationComponent } from './quote-mngquote-buy-auto-declaration.component';

describe('QuoteMngquoteBuyAutoDeclarationComponent', () => {
  let component: QuoteMngquoteBuyAutoDeclarationComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoDeclarationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyAutoDeclarationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoDeclarationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
