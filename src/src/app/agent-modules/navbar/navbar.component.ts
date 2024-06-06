import { Component, OnInit } from "@angular/core";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { NavbarServiceService } from "../services/navbar-service.service";
import { PATH_CUSTOMER_ZONE, PATH_LEAD } from "&app/@core/utils";

@Component({
  selector: "app-navbar",
  templateUrl: "./navbar.component.html",
  styleUrls: ["./navbar.component.scss"],
})
export class NavbarComponent implements OnInit {
  paymentGuard = false;
  viewnavBtn: string;
  pathLead = PATH_LEAD;
  pathCustomeZone = PATH_CUSTOMER_ZONE;
  panelOpenState = false;
  constructor(
    private navService: NavbarServiceService,
    private authService: AuthService,
  ) {}

  ngOnInit() {
    this.navService.currentMessage.subscribe(
      (message) => (this.viewnavBtn = message),
    );
    this.paymentGuard = this.authService.getGuardFlagPayment;
  }
}
