import { TestBed } from "@angular/core/testing";

import { ChapChapAutoService } from "./chap-chap-auto.service";

describe("ChapChapAutoService", () => {
  let service: ChapChapAutoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChapChapAutoService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
