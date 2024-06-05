import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatNativeDateModule } from "@angular/material/core";
import { MatGridListModule } from "@angular/material/grid-list";
import { MatIconModule } from "@angular/material/icon";
import { MatStepperModule } from "@angular/material/stepper";
import { MatDividerModule } from "@angular/material/divider";
import { MatToolbarModule } from "@angular/material/toolbar";
import { NgModule } from "@angular/core";
import { MatSidenavModule } from "@angular/material/sidenav";
import { MatExpansionModule } from "@angular/material/expansion";
import { ButtonModule } from "primeng/button";
import { RippleModule } from "primeng/ripple";
import { ToastModule } from "primeng/toast";
import { DatePipe } from "@angular/common";
import { ChartModule } from "primeng/chart";
import { AngularSignaturePadModule } from "@almothafar/angular-signature-pad";
import { BreadcrumbModule } from "primeng/breadcrumb";
import { TableModule } from "primeng/table";

import { MessagesModule } from "primeng/messages";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatChipsModule } from "@angular/material/chips";
import { MatDialogModule } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatListModule } from "@angular/material/list";
import { MatMenuModule } from "@angular/material/menu";
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { MatTableModule } from "@angular/material/table";
import { MatTabsModule } from "@angular/material/tabs";

@NgModule({
  imports: [
    MatToolbarModule,
    MatDividerModule,
    MatProgressBarModule,
    MatStepperModule,
    MatTabsModule,
    MatTableModule,
    TableModule,
    MatPaginatorModule,
    MatIconModule,
    MatGridListModule,
    MatNativeDateModule,
    MatDatepickerModule,
    MatSelectModule,
    MatButtonModule,
    MatCheckboxModule,
    MatCardModule,
    MatRadioModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSidenavModule,
    MatListModule,
    MatExpansionModule,
    MatMenuModule,
    ButtonModule,
    RippleModule,
    ToastModule,
    ChartModule,
    AngularSignaturePadModule,
    BreadcrumbModule,
  ],
  exports: [
    MatTabsModule,
    MatToolbarModule,
    MatDividerModule,
    MatStepperModule,
    MatProgressBarModule,
    MatTableModule,
    MatAutocompleteModule,
    MatIconModule,
    MatPaginatorModule,
    MatGridListModule,
    MatNativeDateModule,
    MatDatepickerModule,
    MatSelectModule,
    MatButtonModule,
    MatCheckboxModule,
    MatCardModule,
    MessagesModule,
    MatRadioModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
    MatSidenavModule,
    MatListModule,
    MatExpansionModule,
    MatMenuModule,
    ButtonModule,
    RippleModule,
    ToastModule,
    AngularSignaturePadModule,
    TableModule,
  ],

  providers: [DatePipe],

  declarations: [],
})
export class CustomMaterialModule {}
