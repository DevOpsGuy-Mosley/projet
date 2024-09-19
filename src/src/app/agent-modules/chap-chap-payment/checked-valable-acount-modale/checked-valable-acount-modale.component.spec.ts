import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CheckedValableAcountModaleComponent } from "./checked-valable-acount-modale.component";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { RouterTestingModule } from "@angular/router/testing";

describe("CheckedValableAcountModaleComponent", () => {
  let component: CheckedValableAcountModaleComponent;
  let fixture: ComponentFixture<CheckedValableAcountModaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CheckedValableAcountModaleComponent],
      imports: [
        RouterTestingModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [TranslationService],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckedValableAcountModaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
