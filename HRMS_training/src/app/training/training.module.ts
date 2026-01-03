import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TrainingRoutingModule } from './training-routing.module';


import {SimpleNotificationsModule, NotificationsService} from 'angular2-notifications';

import { DynamicFormComponent } from './dynamic-ui/dynamic-form/dynamic-form.component';
import { DynamicTableComponent } from './dynamic-ui/dynamic-table/dynamic-table.component';
import { DynamicActionButtonsComponent } from './dynamic-ui/dynamic-action-buttons/dynamic-action-buttons.component';
import { MatDialogModule} from '@angular/material/dialog';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import {ConfirmationService} from 'primeng/api';
import {MessageService} from 'primeng/api';
import {ModalModule} from 'ngx-bootstrap/modal';
import { MatButtonModule} from '@angular/material/button';
import { NgxPaginationModule } from 'ngx-pagination';


@NgModule({
  imports: [
    CommonModule,
    TrainingRoutingModule,
    MatDialogModule,
    BrowserAnimationsModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
    ConfirmDialogModule,
    ModalModule,
    NgxPaginationModule,
    SimpleNotificationsModule.forRoot(),
  ],
  declarations: [DynamicFormComponent, DynamicTableComponent, DynamicActionButtonsComponent],
     providers:[ConfirmationService, MessageService, NotificationsService]
})
export class TrainingModule { }
