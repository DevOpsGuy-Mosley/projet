import { TestBed } from "@angular/core/testing";

import { MoloMoloService } from "./molo-molo.service";

describe("MoloMoloService", () => {
  let service: MoloMoloService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MoloMoloService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
