import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { SubscriptionPackObsequeRoutingModule } from "./subscription-pack-obseque-routing.module";
import { SubscriptionPackObsequeComponent } from "./subscription-pack-obseque.component";

@NgModule({
  declarations: [SubscriptionPackObsequeComponent],
  imports: [CommonModule, SubscriptionPackObsequeRoutingModule],
})
export class SubscriptionPackObsequeModule {}
