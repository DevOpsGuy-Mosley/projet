import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentBywaveProcessComponent } from "./payment-bywave-process.component";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
  TranslateService,
} from "@ngx-translate/core";

describe("PaymentBywaveProcessComponent", () => {
  let component: PaymentBywaveProcessComponent;
  let fixture: ComponentFixture<PaymentBywaveProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentBywaveProcessComponent],
      imports: [
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [TranslateService],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentBywaveProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
