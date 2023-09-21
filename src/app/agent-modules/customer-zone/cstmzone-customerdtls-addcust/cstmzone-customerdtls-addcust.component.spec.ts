import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CstmzoneCustomerdtlsAddcustComponent } from './cstmzone-customerdtls-addcust.component';

describe('CstmzoneCustomerdtlsAddcustComponent', () => {
  let component: CstmzoneCustomerdtlsAddcustComponent;
  let fixture: ComponentFixture<CstmzoneCustomerdtlsAddcustComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CstmzoneCustomerdtlsAddcustComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCustomerdtlsAddcustComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
