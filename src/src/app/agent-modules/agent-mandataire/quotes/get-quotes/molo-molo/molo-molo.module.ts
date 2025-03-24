import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { MoloMoloRoutingModule } from "./molo-molo-routing.module";
import { MoloMoloComponent } from "./molo-molo.component";

@NgModule({
  declarations: [MoloMoloComponent],
  imports: [CommonModule, MoloMoloRoutingModule],
})
export class MoloMoloModule {}
