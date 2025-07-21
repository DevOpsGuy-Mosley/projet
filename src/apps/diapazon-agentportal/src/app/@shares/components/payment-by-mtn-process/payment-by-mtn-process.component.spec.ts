import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentByMtnProcessComponent } from "./payment-by-mtn-process.component";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
  TranslateService,
} from "@ngx-translate/core";

describe("PaymentByMtnProcessComponent", () => {
  let component: PaymentByMtnProcessComponent;
  let fixture: ComponentFixture<PaymentByMtnProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentByMtnProcessComponent],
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
    fixture = TestBed.createComponent(PaymentByMtnProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should emit goBackEvent with true when goBack is called", () => {
    spyOn(component.goBackEvent, "emit");

    component.goBack();

    expect(component.goBackEvent.emit).toHaveBeenCalledWith(true);
  });
});
