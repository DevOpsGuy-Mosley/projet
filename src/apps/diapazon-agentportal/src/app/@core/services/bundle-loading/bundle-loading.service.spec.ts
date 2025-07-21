import { TestBed } from "@angular/core/testing";

import { BundleLoadingService } from "./bundle-loading.service";
import { RouterTestingModule } from "@angular/router/testing";

describe("BundleLoadingService", () => {
  let service: BundleLoadingService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
    });
    service = TestBed.inject(BundleLoadingService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
