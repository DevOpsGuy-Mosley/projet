import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentBymoovProcessComponent } from "./payment-bymoov-process.component";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
  TranslateService,
} from "@ngx-translate/core";

describe("PaymentBymoovProcessComponent", () => {
  let component: PaymentBymoovProcessComponent;
  let fixture: ComponentFixture<PaymentBymoovProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentBymoovProcessComponent],
      providers: [TranslateService],
      imports: [
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentBymoovProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
