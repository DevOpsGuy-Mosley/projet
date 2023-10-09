import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyApaAgentinfoComponent } from './quote-mngquote-buy-apa-agentinfo.component';

describe('QuoteMngquoteBuyApaAgentinfoComponent', () => {
  let component: QuoteMngquoteBuyApaAgentinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaAgentinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyApaAgentinfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaAgentinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
