import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentByOrangeProcessComponent } from "./payment-by-orange-process.component";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";

describe("PaymentByOrangeProcessComponent", () => {
  let component: PaymentByOrangeProcessComponent;
  let fixture: ComponentFixture<PaymentByOrangeProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentByOrangeProcessComponent],
      imports: [
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // Fake loader for testing
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentByOrangeProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
