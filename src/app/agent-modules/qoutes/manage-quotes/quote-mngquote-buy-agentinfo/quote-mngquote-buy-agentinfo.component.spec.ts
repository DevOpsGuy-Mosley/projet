import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyAgentinfoComponent } from './quote-mngquote-buy-agentinfo.component';

describe('QuoteMngquoteBuyAgentinfoComponent', () => {
  let component: QuoteMngquoteBuyAgentinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAgentinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyAgentinfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAgentinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
