import { TestBed } from "@angular/core/testing";

import { CommonToasterService } from "./common-toaster.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
import { ToastrModule } from "ngx-toastr";
import { HttpClient } from "@angular/common/http";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";

describe("CommonToasterService", () => {
  let service: CommonToasterService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        ToastrModule.forRoot(),
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useFactory: HttpLoaderFactory,
            deps: [HttpClient],
          },
        }),
      ],
      providers: [CommonToasterService, TranslationService],
    });

    service = TestBed.inject(CommonToasterService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
