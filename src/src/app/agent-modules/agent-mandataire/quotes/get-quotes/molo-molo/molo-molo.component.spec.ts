import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from "@angular/core/testing";

import { MoloMoloComponent } from "./molo-molo.component";

import { ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { TableModule } from "primeng/table";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
  // TranslateService,
} from "@ngx-translate/core";

import { QuoteSaveViewComponent } from "./quote-save-view/quote-save-view.component";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { CdkStepper } from "@angular/cdk/stepper";
import { MoloMoloRoutingModule } from "./molo-molo-routing.module";
import { TranslationService } from "&app/@core/utils";
import {
  provideHttpClientTesting,
  HttpClientTestingModule,
} from "@angular/common/http/testing";
import { Router } from "@angular/router";
import { Location } from "@angular/common";

describe("MoloMoloComponent", () => {
  let component: MoloMoloComponent;
  let fixture: ComponentFixture<MoloMoloComponent>;

  let router: Router;
  let location: Location;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj("TranslationService", [
      "handleTranslation",
    ]);

    await TestBed.configureTestingModule({
      imports: [
        MoloMoloRoutingModule,
        MatStepperModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatOptionModule,
        MatDatepickerModule,
        NoopAnimationsModule,
        MatButtonModule,
        TableModule,
        HttpClientTestingModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // avoids real HTTP requests
          },
        }),
      ],
      declarations: [
        MoloMoloComponent,
        // QuoteFormComponent,
        QuoteSaveViewComponent,
      ],
      providers: [
        { provide: TranslationService, useValue: spy },
        { provide: CdkStepper, useValue: {} },
        provideHttpClientTesting(),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(MoloMoloComponent);
    component = fixture.componentInstance;

    router = TestBed.inject(Router);
    location = TestBed.inject(Location);

    router.initialNavigation();
  });
  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to "" and render MoloMoloComponent', fakeAsync(() => {
    router.navigate([""]);
    tick();
    expect(location.path()).toBe("");
  }));

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
