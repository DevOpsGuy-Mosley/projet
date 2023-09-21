import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CstmzoneCustomerdtlsComponent } from './cstmzone-customerdtls.component';

describe('CstmzoneCustomerdtlsComponent', () => {
  let component: CstmzoneCustomerdtlsComponent;
  let fixture: ComponentFixture<CstmzoneCustomerdtlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CstmzoneCustomerdtlsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCustomerdtlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
