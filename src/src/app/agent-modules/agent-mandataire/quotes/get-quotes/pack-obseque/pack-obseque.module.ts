import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { PackObsequeRoutingModule } from "./pack-obseque-routing.module";
import { PackObsequeComponent } from "./pack-obseque.component";

@NgModule({
  declarations: [PackObsequeComponent],
  imports: [CommonModule, PackObsequeRoutingModule],
})
export class PackObsequeModule {}
