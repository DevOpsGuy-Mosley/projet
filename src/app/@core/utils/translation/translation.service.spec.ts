import { TestBed } from "@angular/core/testing";

import { FakeLoader, TranslationService } from "./translation.service";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";

describe("TranslationService", () => {
  let service: TranslationService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: FakeLoader },
        }),
      ],
      providers: [TranslationService],
    });
    service = TestBed.inject(TranslationService);
  });

  it("should be created ", () => {
    expect(service).toBeTruthy();
  });
});
