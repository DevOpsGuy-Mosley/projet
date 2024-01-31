import { TestBed } from "@angular/core/testing";

import { UniversalApiInterceptorService } from "./universal-api-interceptor.service";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { AuthService } from "&app/Service/auth.service";
import { BasicLoaderService } from "&app/interceptor/basic-loader.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("UniversalApiInterceptorService", () => {
  let service: UniversalApiInterceptorService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [BasicLoaderService, AuthService, CommonToasterService],
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(UniversalApiInterceptorService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
