import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/Service/auth.service';
import { NavbarServiceService } from '../services/navbar-service.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit {
  paymentGuard: boolean = false;
  viewnavBtn: string;

  panelOpenState = false;
  constructor(
    private navService: NavbarServiceService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.navService.currentMessage.subscribe(
      (message) => (this.viewnavBtn = message)
    );
    this.paymentGuard = this.authService.getGuardFlagPayment;
  }
}
