import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CstmzoneCstmpayatagentComponent } from './cstmzone-cstmpayatagent.component';

describe('CstmzoneCstmpayatagentComponent', () => {
  let component: CstmzoneCstmpayatagentComponent;
  let fixture: ComponentFixture<CstmzoneCstmpayatagentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CstmzoneCstmpayatagentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmpayatagentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
