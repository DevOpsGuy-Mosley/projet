import { TestBed } from "@angular/core/testing";

import { UniversalApiInterceptorService } from "./universal-api-interceptor.service";

describe("UniversalApiInterceptorService", () => {
  let service: UniversalApiInterceptorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UniversalApiInterceptorService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
