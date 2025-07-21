import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriberInfoFormsComponent } from "./subscriber-info-forms.component";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
  TranslateService,
} from "@ngx-translate/core";

describe("SubscriberInfoFormsComponent", () => {
  let component: SubscriberInfoFormsComponent;
  let fixture: ComponentFixture<SubscriberInfoFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SubscriberInfoFormsComponent],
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
    fixture = TestBed.createComponent(SubscriberInfoFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
