import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CstmzoneCstmchngreqComponent } from './cstmzone-cstmchngreq.component';

describe('CstmzoneCstmchngreqComponent', () => {
  let component: CstmzoneCstmchngreqComponent;
  let fixture: ComponentFixture<CstmzoneCstmchngreqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CstmzoneCstmchngreqComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmchngreqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
