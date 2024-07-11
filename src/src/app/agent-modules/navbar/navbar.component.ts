import { Component, OnInit } from "@angular/core";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { NavbarServiceService } from "../services/navbar-service.service";
import {
  PATH_CHAP_CHAP,
  PATH_CUSTOMER_ZONE,
  PATH_FAQ,
  PATH_LEAD,
  PATH_PLOLICIES,
  PATH_PRODUCT,
  PATH_QUOTES,
  TranslationService,
} from "&app/@core/utils";
import { PermissionManagerService } from "&app/@core/services/permission-manager/permission-manager.service";
import { Role } from "&app/@shares/models/role";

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
  pathProduct = PATH_PRODUCT;
  pathQuote = PATH_QUOTES;
  pathPolicies = PATH_PLOLICIES;
  pathFAQ = PATH_FAQ;
  pathChapChap = PATH_CHAP_CHAP;

  panelOpenState = false;
  isChapChapCustomer = false;
  isExpanded = true;
  constructor(
    private navService: NavbarServiceService,
    private authService: AuthService,
    private translationService: TranslationService,
    private permissionManagerService: PermissionManagerService,
  ) {
    this.translationService.handleTranslation();
  }

  ngOnInit() {
    this.navService.currentMessage.subscribe(
      (message) => (this.viewnavBtn = message),
    );
    this.paymentGuard = this.authService.getGuardFlagPayment;
    this.isChapChapCustomer =
      this.permissionManagerService.getRole() === Role.CHAP_CHAP;
  }
}
