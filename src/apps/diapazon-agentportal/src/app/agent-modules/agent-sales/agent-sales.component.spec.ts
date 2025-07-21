import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentSalesComponent } from "./agent-sales.component";
import { provideRouter, RouterModule, Routes } from "@angular/router";
import { ChapChapDashboardComponent } from "./chap-chap-dashboard/chap-chap-dashboard.component";
class MockChapChapAuthorizeGuard {
  canActivate() {
    return true;
  }
}

const routes: Routes = [
  {
    path: "",
    component: AgentSalesComponent,
    canActivate: [MockChapChapAuthorizeGuard],
    children: [
      {
        path: "",
        pathMatch: "full",
        component: ChapChapDashboardComponent,
      },
      {
        path: "ChapChapMoto",
        loadChildren: () =>
          import("./chap-chap-moto/chap-chap-payment.module").then(
            (m) => m.ChapChapPaymentModule,
          ),
      },
      {
        path: "ChapChapAuto",
        loadChildren: () =>
          import("./chap-chap-auto/chap-chap-auto.module").then(
            (m) => m.ChapChapAutoModule,
          ),
      },
      {
        path: "ChapChapContracts",
        loadChildren: () =>
          import("./chap-chap-contracts/chap-chap-contracts.module").then(
            (m) => m.ChapChapContractsModule,
          ),
      },
    ],
  },
];

describe("AgentSalesComponent", () => {
  let component: AgentSalesComponent;
  let fixture: ComponentFixture<AgentSalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentSalesComponent],
      imports: [RouterModule],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(AgentSalesComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
