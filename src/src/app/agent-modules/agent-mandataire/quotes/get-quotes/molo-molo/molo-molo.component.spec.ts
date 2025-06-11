import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from "@angular/core/testing";

import { MoloMoloComponent } from "./molo-molo.component";

import { QuoteSaveViewComponent } from "./quote-save-view/quote-save-view.component";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { CdkStepper } from "@angular/cdk/stepper";
import { MoloMoloRoutingModule } from "./molo-molo-routing.module";
import { TranslationService } from "&app/@core/utils";
import { provideHttpClientTesting } from "@angular/common/http/testing";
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
      imports: [MoloMoloRoutingModule],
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
