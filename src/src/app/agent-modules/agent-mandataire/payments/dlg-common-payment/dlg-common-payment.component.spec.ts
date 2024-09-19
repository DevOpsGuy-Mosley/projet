import { ComponentFixture, TestBed } from "@angular/core/testing";

import { DlgCommonPaymentComponent } from "./dlg-common-payment.component";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";

describe("DlgCommonPaymentComponent", () => {
  let component: DlgCommonPaymentComponent;
  let fixture: ComponentFixture<DlgCommonPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DlgCommonPaymentComponent],
      imports: [
        HttpClientTestingModule,
        MatFormFieldModule,
        MatInputModule,
        FormsModule,
        ReactiveFormsModule,
        BrowserAnimationsModule,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DlgCommonPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    window.onbeforeunload = jasmine.createSpy();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
