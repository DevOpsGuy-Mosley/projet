import { TestBed } from "@angular/core/testing";

import { UniversalApiInterceptorService } from "./universal-api-interceptor.service";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { RouterTestingModule } from "@angular/router/testing";

describe("UniversalApiInterceptorService", () => {
  let service: UniversalApiInterceptorService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        BasicLoaderService,
        { provide: CommonToasterService, useValue: {} },
        { provide: AuthService, useValue: {} },
      ],
      imports: [HttpClientTestingModule, RouterTestingModule],
    });
    service = TestBed.inject(UniversalApiInterceptorService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
