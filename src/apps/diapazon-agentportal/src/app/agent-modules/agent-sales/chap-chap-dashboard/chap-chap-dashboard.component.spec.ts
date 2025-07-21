import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ChapChapDashboardComponent } from "./chap-chap-dashboard.component";
import {
  TranslateLoader,
  TranslateModule,
  TranslateService,
} from "@ngx-translate/core";
import { FakeLoader } from "&app/@core/utils/translation/translation.service";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { of } from "rxjs";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatChipsModule } from "@angular/material/chips";
import { MatIconModule } from "@angular/material/icon";
import { By } from "@angular/platform-browser";

const ActivatedRouteValue = {
  params: of({ id: "123" }),
  queryParams: of({}),
  snapshot: {
    paramMap: {
      get: () => "123",
    },
  },
};

describe("ChapChapDashboardComponent", () => {
  let component: ChapChapDashboardComponent;
  let fixture: ComponentFixture<ChapChapDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ChapChapDashboardComponent,

        MatCardModule,
        MatChipsModule,
        MatButtonModule,
        MatIconModule,
        RouterModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: FakeLoader, // Fake loader for testing
          },
        }),
      ],
      providers: [
        TranslateService,
        {
          provide: ActivatedRoute,
          useValue: ActivatedRouteValue,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ChapChapDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should display moto icon image with correct attributes", () => {
    const imgMotoCycleIconEl: HTMLImageElement = fixture.debugElement.query(
      By.css("#moto-cycle-icon"),
    ).nativeElement;
    const imgCarIconEl: HTMLImageElement = fixture.debugElement.query(
      By.css("#car-icon"),
    ).nativeElement;

    expect(imgMotoCycleIconEl).toBeTruthy();
    expect(imgCarIconEl).toBeTruthy();
    expect(imgMotoCycleIconEl.src).toContain("moto-cycle-icon.svg");
    expect(imgCarIconEl.src).toContain("car-icon.svg");
    expect(imgMotoCycleIconEl.alt).toBe("moto-cycle-icon");
    expect(imgCarIconEl.alt).toBe("car-icon");
    expect(imgMotoCycleIconEl.width).toBe(30);
    expect(imgCarIconEl.width).toBe(30);
  });

  it('should display title text as "Moto"', () => {
    const titleEl = fixture.debugElement.query(
      By.css("#moto-title"),
    ).nativeElement;
    expect(titleEl.textContent.trim()).toBe("Moto");
  });

  it('should display title text as "Auto"', () => {
    const titleEl = fixture.debugElement.query(
      By.css("#auto-title"),
    ).nativeElement;
    expect(titleEl.textContent.trim()).toBe("Auto");
  });

  it('should display chip with "Assurance 2/3 Roues"', () => {
    const chipEl = fixture.debugElement.query(
      By.css("#subtitle-moto"),
    ).nativeElement;
    expect(chipEl.textContent.trim()).toBe("Assurance 2/3 Roues");
  });
  it('should display chip with "Assurance Auto"', () => {
    const chipEl = fixture.debugElement.query(
      By.css("#subtitle-auto"),
    ).nativeElement;
    expect(chipEl.textContent.trim()).toBe("Assurance Auto");
  });

  it("should render the subtitle", () => {
    const subtitleEl: HTMLElement = fixture.debugElement.query(
      By.css("#chap_chap_moto_content_subtext"),
    ).nativeElement;
    expect(subtitleEl.textContent).toContain("chap_chap_moto_content_subtext");
  });
  it("should render the subtitle", () => {
    const subtitleEl: HTMLElement = fixture.debugElement.query(
      By.css("#chap_chap_auto_content_subtext"),
    ).nativeElement;
    expect(subtitleEl.textContent).toContain("chap_chap_auto_content_subtext");
  });

  it("should render guarantees list with correct keys", () => {
    const listItems = fixture.debugElement.queryAll(
      By.css("#moto-list-conten"),
    );
    expect(listItems.length).toBe(3);

    expect(listItems[0].nativeElement.textContent).toContain(
      "chap_chap_moto_guaranty_01",
    );
    expect(listItems[1].nativeElement.textContent).toContain(
      "chap_chap_moto_guaranty_02",
    );
    expect(listItems[2].nativeElement.textContent).toContain(
      "chap_chap_moto_guaranty_03",
    );
  });
  it("should render guarantees list with correct keys", () => {
    const listItems = fixture.debugElement.queryAll(
      By.css("#auto-list-conten"),
    );
    expect(listItems.length).toBe(3);

    expect(listItems[0].nativeElement.textContent).toContain(
      "chap_chap_auto_guaranty_01",
    );
    expect(listItems[1].nativeElement.textContent).toContain(
      "chap_chap_auto_guaranty_02",
    );
    expect(listItems[2].nativeElement.textContent).toContain(
      "chap_chap_auto_guaranty_03",
    );
  });

  it("should render the other guarantees text", () => {
    const moreListEl = fixture.debugElement.query(
      By.css(".more-list"),
    ).nativeElement;
    expect(moreListEl.textContent).toContain("other_guarantees");
  });

  it("should display all mat-icons", () => {
    const icons = fixture.debugElement.queryAll(By.css("mat-icon"));
    expect(icons.length).toBeGreaterThanOrEqual(4);
    expect(icons[0].nativeElement.textContent.trim()).toBe("beenhere");
    expect(icons[1].nativeElement.textContent.trim()).toBe("check_circle");
  });

  it("should render translated monthly_bonus label", () => {
    const label = fixture.debugElement.query(By.css(".label")).nativeElement;
    expect(label.textContent).toContain("monthly_bonus");
  });

  it('should display amount "8 000 CFA"', () => {
    const amount = fixture.debugElement.query(By.css(".amount")).nativeElement;
    expect(amount.textContent).toContain("8 000 CFA");
  });

  it("should render mat-icon with query_builder", () => {
    const icon = fixture.debugElement.query(
      By.css("#query-builder"),
    ).nativeElement;
    expect(icon.textContent.trim()).toBe("query_builder");
  });

  it("should have routerLink set to /AgentSales/ChapChapMoto", () => {
    const button = fixture.debugElement.query(By.css("#btn-subscription"));
    const routerLink = button.attributes["ng-reflect-router-link"];
    expect(routerLink).toBe("/AgentSales/ChapChapMoto");
  });

  it("should have routerLink set to /AgentSales/ChapChapAuto", () => {
    const button = fixture.debugElement.query(By.css("#btn-auto-subscription"));
    const routerLink = button.attributes["ng-reflect-router-link"];
    expect(routerLink).toBe("/AgentSales/ChapChapAuto");
  });

  it("should contain the subscribe translation key", () => {
    const button = fixture.debugElement.query(
      By.css("#btn-subscription"),
    ).nativeElement;
    expect(button.textContent).toContain("subscribe");
  });
});
