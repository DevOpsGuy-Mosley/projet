import { TestBed } from "@angular/core/testing";

import { TranslationService } from "./translation.service";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpClient } from "@angular/common/http";
import { HttpLoaderFactory } from "../http-loader-factory";

describe("TranslationService", () => {
  let service: TranslationService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useFactory: HttpLoaderFactory,
            deps: [HttpClient],
          },
        }),
      ],
      providers: [TranslationService],
    });
    service = TestBed.inject(TranslationService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
