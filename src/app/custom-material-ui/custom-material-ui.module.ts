import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatStepperModule } from '@angular/material/stepper';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatToolbarModule } from '@angular/material/toolbar';
import { NgModule } from '@angular/core';
import { MatRadioModule } from '@angular/material/radio';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatListModule} from '@angular/material/list';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatMenuModule} from '@angular/material/menu';
import {ButtonModule} from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import {ToastModule} from 'primeng/toast';
import { DatePipe } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { AngularSignaturePadModule } from '@almothafar/angular-signature-pad';
import {BreadcrumbModule} from 'primeng/breadcrumb';




@NgModule({
    imports: [
        MatToolbarModule,
        MatDividerModule,
        MatProgressBarModule,
        MatStepperModule,
        MatTabsModule,
        MatTableModule,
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
        ButtonModule,RippleModule,ToastModule, ChartModule,AngularSignaturePadModule,BreadcrumbModule
    ],
    exports: [
        MatTabsModule,
        MatToolbarModule,
        MatDividerModule,
        MatStepperModule,
        MatProgressBarModule,
        MatTableModule,
        MatIconModule,
        MatPaginatorModule,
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
        ButtonModule,RippleModule,ToastModule,AngularSignaturePadModule
    ],

    providers: [
        DatePipe
      ],

    declarations: []
})
export class CustomMaterialModule { }
