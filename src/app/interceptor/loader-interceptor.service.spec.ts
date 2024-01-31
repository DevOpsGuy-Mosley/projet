import { TestBed } from "@angular/core/testing";

import { LoaderInterceptorService } from "./loader-interceptor.service";
import { TokenStorageService } from "&app/@core/services";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { RouterTestingModule } from "@angular/router/testing";
import { BasicLoaderService } from "./basic-loader.service";

describe("LoaderInterceptorService", () => {
  let service: LoaderInterceptorService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [BasicLoaderService, TokenStorageService],
      imports: [HttpClientTestingModule, RouterTestingModule],
    });
    service = TestBed.inject(LoaderInterceptorService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
