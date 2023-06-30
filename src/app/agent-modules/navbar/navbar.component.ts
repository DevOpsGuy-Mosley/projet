import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { AuthService } from 'src/app/Service/auth.service';
import { NavbarServiceService } from '../services/navbar-service.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  // @Output() toggleSidenavBarEvt: EventEmitter<any> = new EventEmitter();

  paymentGuard: boolean = false;
  viewnavBtn: string;

  panelOpenState = false;
  constructor(private navService: NavbarServiceService, private authService: AuthService) {}

  ngOnInit(): void {
    this.navService.currentMessage.subscribe(message => (this.viewnavBtn = message));
    this.paymentGuard = this.authService.getGuardFlagPayment;
  }

  // toggleSidenavBar() {
  //   this.toggleSidenavBarEvt.emit();
  //   this.navService.changeMessage('visible');
  // }
}
