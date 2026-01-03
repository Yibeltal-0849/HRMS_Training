import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import { BsModalService } from 'ngx-bootstrap/modal';
import {ServiceRoutingModule} from './service-routing.module';
import {ServiceComponent} from './service.component';
import {ServiceService} from './service.service';
import {TreeModule} from 'primeng/tree';
import {TableModule} from 'primeng/table';
import {CheckboxModule} from 'primeng/checkbox';
// import {AngularFontAwesomeModule} from 'angular-font-awesome';
import {TabsModule} from 'ngx-bootstrap/tabs';
import {BsDropdownModule} from 'ngx-bootstrap/dropdown';
import {ToastModule} from 'primeng/toast';
import {MessageService} from 'primeng/api';
import {DialogModule} from 'primeng/dialog';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {NgxSpinnerModule} from 'ngx-spinner';
import {LoadingComponent} from '../shared/loading/loading.component';
import {SimpleNotificationsModule} from 'angular2-notifications';
import {TranslateModule} from '@ngx-translate/core';
// import {SidebarModule} from 'ng-sidebar';
import {BrowserModule} from '@angular/platform-browser';
import {NgxSmartModalModule} from 'ngx-smart-modal';
import {FileUploadModule} from 'primeng/fileupload';
import { FormDisplayComponent } from './form-display/form-display.component';
import { SurveyComponent } from './task-layout/layout.component';
import { DemoComponent } from './demo/demo.component';
import { FormNotFoundComponent } from '../shared/form-not-found/form-not-found.component';
import {PropertyRegisterComponent} from './property-register/property-register.component';
import {CertificateVersionComponent} from './certificate-version/certificate-version.component';
import {DeptSuspensionRecordComponent} from './dept-suspension-record/dept-suspension-record.component';

import {TitleDeedRegistrationComponent} from './title-deed-registration/title-deed-registration.component';
import {MeasurmentComponent} from './measurment/measurment.component';
import {ThemComponent} from './them/them.component';

import {MatDialogModule} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon'
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import {ConfirmDialogModule} from 'primeng/confirmdialog';
// import { Ng2SearchPipeModule } from 'ng2-search-filter';
import {ConfirmationService} from 'primeng/api';
import { NgxPaginationModule } from 'ngx-pagination';
import { TrainingApplicationComponent } from '../training/training-application/training-application.component';
import { PlannedTrainingComponent } from './planned-training/planned-training.component';
import { TrainingComponent } from '../training/training/training.component'
import { TrainingApprovalComponent } from '../training/training-approval/training-approval.component'
import { TrainingParticipantsComponent} from '../training/training-participants/training-participants.component'
import { LeaseOwnerShipComponent} from './lease-owner-ship/lease-owner-ship.component';
import { TrainingDetailComponent } from './training-detail/training-detail.component'
import {InnitiativeComponent} from './innitiative/innitiative.component'
import {ProviderComponent} from './provider/provider.component'
import { MatSidenavModule } from '@angular/material/sidenav';
import { FilterPipeCustom } from '../filterpipecustom';
@NgModule({
  imports: [
    BrowserModule,
    CommonModule,
    DialogModule,
    FormsModule,
    ReactiveFormsModule,
    ServiceRoutingModule,
    // AngularFontAwesomeModule,
    TreeModule,MatSidenavModule,
    NgxPaginationModule,
    ConfirmDialogModule,
    MatDialogModule,
    MatButtonModule,
    TableModule,
    TabsModule.forRoot(),
    CheckboxModule,
    MatIconModule,
    ToastModule,
    // Ng2SearchPipeModule,
    BrowserAnimationsModule,
    BsDropdownModule,
    NgbDropdownModule,
    BsDropdownModule.forRoot(),
    SimpleNotificationsModule.forRoot(),
    TranslateModule.forChild({}),
    // SidebarModule.forRoot(),
    NgxSpinnerModule,
    FileUploadModule,
    NgxSmartModalModule.forChild(),
  ],
  declarations: [ServiceComponent, SurveyComponent, LoadingComponent, LeaseOwnerShipComponent, InnitiativeComponent,ProviderComponent,
    FormNotFoundComponent, PropertyRegisterComponent, CertificateVersionComponent, TrainingApplicationComponent,
    DeptSuspensionRecordComponent, TitleDeedRegistrationComponent, PlannedTrainingComponent, TrainingComponent, FilterPipeCustom,
    FormDisplayComponent,DemoComponent, MeasurmentComponent, ThemComponent, TrainingParticipantsComponent, TrainingDetailComponent,TrainingApprovalComponent],
  providers: [ServiceService,BsModalService, MessageService, ConfirmationService],
//  entryComponents: [PlannedTrainingComponent, TrainingDetailComponent, InnitiativeComponent,ProviderComponent]
})

export class ServiceModule {
}
