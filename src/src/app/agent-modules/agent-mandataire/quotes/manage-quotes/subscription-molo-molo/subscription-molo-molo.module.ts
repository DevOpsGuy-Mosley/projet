import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { SubscriptionMoloMoloRoutingModule } from "./subscription-molo-molo-routing.module";
import { SubscriptionMoloMoloComponent } from "./subscription-molo-molo.component";

@NgModule({
  declarations: [SubscriptionMoloMoloComponent],
  imports: [CommonModule, SubscriptionMoloMoloRoutingModule],
})
export class SubscriptionMoloMoloModule {}
