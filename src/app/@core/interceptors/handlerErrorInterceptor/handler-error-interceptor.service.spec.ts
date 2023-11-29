import { TestBed } from "@angular/core/testing";

import { HandlerErrorInterceptorService } from "./handler-error-interceptor.service";

describe("HandlerErrorInterceptorService", () => {
  let service: HandlerErrorInterceptorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HandlerErrorInterceptorService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
