import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { AutoRoutingModule } from "./auto-routing.module";
import { TranslationService } from "&app/@core/utils/translation/translation.service";

@NgModule({
  declarations: [],
  imports: [CommonModule, AutoRoutingModule],
  providers: [TranslationService],
})
export class AutoModule {}
