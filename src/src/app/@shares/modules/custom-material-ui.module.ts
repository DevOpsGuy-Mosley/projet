import { MatLegacySelectModule as MatSelectModule } from "@angular/material/legacy-select";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatNativeDateModule } from "@angular/material/core";
import { MatLegacyFormFieldModule as MatFormFieldModule } from "@angular/material/legacy-form-field";
import { MatLegacyInputModule as MatInputModule } from "@angular/material/legacy-input";
import { MatGridListModule } from "@angular/material/grid-list";
import { MatIconModule } from "@angular/material/icon";
import { MatLegacyButtonModule as MatButtonModule } from "@angular/material/legacy-button";
import { MatLegacyPaginatorModule as MatPaginatorModule } from "@angular/material/legacy-paginator";
import { MatLegacyTableModule as MatTableModule } from "@angular/material/legacy-table";
import { MatLegacyTabsModule as MatTabsModule } from "@angular/material/legacy-tabs";
import { MatLegacyDialogModule as MatDialogModule } from "@angular/material/legacy-dialog";
import { MatLegacyProgressBarModule as MatProgressBarModule } from "@angular/material/legacy-progress-bar";
import { MatStepperModule } from "@angular/material/stepper";
import { MatLegacyCheckboxModule as MatCheckboxModule } from "@angular/material/legacy-checkbox";
import { MatLegacyCardModule as MatCardModule } from "@angular/material/legacy-card";
import { MatDividerModule } from "@angular/material/divider";
import { MatToolbarModule } from "@angular/material/toolbar";
import { NgModule } from "@angular/core";
import { MatLegacyRadioModule as MatRadioModule } from "@angular/material/legacy-radio";
import { MatSidenavModule } from "@angular/material/sidenav";
import { MatLegacyListModule as MatListModule } from "@angular/material/legacy-list";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatLegacyMenuModule as MatMenuModule } from "@angular/material/legacy-menu";
import { ButtonModule } from "primeng/button";
import { RippleModule } from "primeng/ripple";
import { ToastModule } from "primeng/toast";
import { DatePipe } from "@angular/common";
import { ChartModule } from "primeng/chart";
import { AngularSignaturePadModule } from "@almothafar/angular-signature-pad";
import { BreadcrumbModule } from "primeng/breadcrumb";
import { TableModule } from "primeng/table";
import { MatLegacyAutocompleteModule as MatAutocompleteModule } from "@angular/material/legacy-autocomplete";
import { MessagesModule } from "primeng/messages";
import { MatLegacyChipsModule as MatChipsModule } from "@angular/material/legacy-chips";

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
