import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { CommissionDashbordViewsRoutingModule } from "./commission-dashbord-views-routing.module";
import { CommissionDashbordViewsComponent } from "./commission-dashbord-views.component";

@NgModule({
  declarations: [CommissionDashbordViewsComponent],
  imports: [
    CommonModule,
    CommissionDashbordViewsRoutingModule,
    CommonModule,
    TranslateModule,
  ],
})
export class CommissionDashbordViewsModule {}
