import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import * as Survey from 'survey-angular';
import {LayoutService} from './layout.service';
import {ActivatedRoute, Params} from '@angular/router';
import { ServiceService } from '../service.service';
import { NotificationsService } from 'angular2-notifications';
import { environment } from 'src/environments/environment';


@Component({
  selector: 'app-servy',
  templateUrl: `layout.component.html`,
  styleUrls: ['styles.css']
})
export class SurveyComponent implements OnInit {
  @Output() completed = new EventEmitter();
  @Input() formData;
  @Input() formcode;
  @Input() Mode;
  surveyModel: any;
  json;
  data: any;
  ID = 'surveyElement'
  serviceId;
  docid;
  licSer;
  sdpID;
  todoID;
  appCode;
  ServID;
  taskID;
  orgID;
  AppNo;
  hrUser:any
  username
  FormData;
  licenceService;
  licenceData: any;
  servCode;
  servName;
  constructor(private activatedRoute: ActivatedRoute, private service: LayoutService,
    private serviceService: ServiceService, private notificationsService: NotificationsService) {
  }


  ngOnInit() {

    this.activatedRoute.params.subscribe((params: Params) => {
      // this.formcode = params['formcode'];
      console.log(this.service.getFormData(this.formcode));
      this.serviceService.GetForm(params['formcode']).subscribe(data => {

        if(data != 'No Data'){
          this.viewform(data);
        }else{
          console.log("form error ",data)
          this.service.getFormData(this.formcode).subscribe(data => {
            this.viewform(data);

          }, error => console.log(error));

        }

      }, error => console.log(error));
      // console.log(this.data);
      // this.surveyModel = new Survey.Model(this.data);
      // Survey.SurveyNG.render('surveyElement', {model: this.surveyModel});
    });
  }


  viewform(data: any): any {
    this.surveyModel = new Survey.Model(data);
    this.surveyModel.data = this.formData;
    if (this.Mode) {
      this.surveyModel.mode = this.Mode;//'display';
      Survey.SurveyNG.render(this.ID, {model: this.surveyModel});
    } else {
      Survey.SurveyNG.render(this.ID, {model: this.surveyModel});
      this.surveyModel.onComplete.add(result => {
        console.log('result', result);
        this.completed.emit(result.data);
      },error =>{

         this.notificationsService.error('Error', 'SomeThing Went Wrong',{
          timeOut: 3000,
          showProgressBar: true,
          pauseOnHover: true,
          clickToClose: true
        
         });
        console.log(error)
      });

    }

  }
}
