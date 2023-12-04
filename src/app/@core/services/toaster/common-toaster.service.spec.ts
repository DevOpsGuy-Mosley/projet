import { TestBed } from "@angular/core/testing";

import { CommonToasterService } from "./common-toaster.service";

describe("CommonToasterService", () => {
  let service: CommonToasterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CommonToasterService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
