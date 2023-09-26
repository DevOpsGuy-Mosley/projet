import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyAutoAgentinfoComponent } from './quote-mngquote-buy-auto-agentinfo.component';

describe('QuoteMngquoteBuyAutoAgentinfoComponent', () => {
  let component: QuoteMngquoteBuyAutoAgentinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoAgentinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyAutoAgentinfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoAgentinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
