import {  Component, OnInit ,ChangeDetectorRef} from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { ServiceService } from 'src/app/service/service.service';
import { Guid } from "guid-typescript";
import { NotificationsService } from 'angular2-notifications';
import { ConfirmationService } from 'primeng/api';
import { Training } from 'src/app/shared/training.model';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-training',
  templateUrl: './training.component.html',
  styleUrls: ['./training.component.css'],
  
})
export class TrainingComponent implements OnInit {
  AddTraining:FormGroup
  operation:boolean=false
  public id:string
  TrainList:any
  TrainingForUpdate:Training
  appCode:string
  ServID:string
  taskID:string
  orgID:string
  username:string
  docID:string
  
  todoID:string
  licenceService;
  licenceData: any;
  hrUser:any
  AppNo:string;
  servCode:string;
  servName:string;
  config:any = {
    itemsPerPage: 1,
    currentPage: 1,
  };
 p
  HighlightRow: any;
  constructor(public serviceService:ServiceService, public notificationsService:NotificationsService,
    public confirmationService:ConfirmationService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.id=Guid.create().toString()
    
    this.serviceService.disablefins=true
    this.refreshList()
    this.serviceService.getUserInfoByUserName(environment.username).subscribe(uname=>{
      this.hrUser=uname[0]
      this.orgID=this.hrUser.organization_code
    })
    if(this.serviceService.ApplicationNo==null){
      console.log("from Menu")
    this.appCode="00000000-0000-0000-0000-000000000000"
    //service id
    this.ServID=this.serviceService.servID
    //taskid
    this.taskID=this.serviceService.taskID
    this.orgID=this.orgID
    this.username=environment.username
    
    this.docID="00000000-0000-0000-0000-000000000000"
    this.todoID="00000000-0000-0000-0000-000000000000"
    }
    else{
     this.appCode=this.serviceService.ApplicationNo
     console.log(this.appCode)
     this.serviceService.getAll(this.appCode).subscribe(licenceService=>{
      this.licenceService = licenceService;
      console.log('Licence Service', this.licenceService);
      this.licenceData = this.licenceService.list[0];
      this.ServID=this.serviceService.servID
      this.taskID=this.serviceService.taskID
      this.orgID=this.orgID
      this.username=environment.username
      
      this.docID=this.serviceService.docID
      this.todoID="00000000-0000-0000-0000-000000000000"
      this.appCode=this.licenceData.Licence_Service_ID;;
      })
    }  
    this.AddTraining  = new FormGroup({
      training_ID: new FormControl(this.id),
      training_Name: new FormControl(),
      training_Hour: new FormControl(),
      description: new FormControl(),
      pass_Point: new FormControl(),
      is_Active: new FormControl(),
    });
  }
  submitForm(){
    if(this.appCode==undefined){
      this.appCode='00000000-0000-0000-0000-000000000000';
    }
    if(this.orgID==undefined){
      this.orgID='00000000-0000-0000-0000-000000000000';
    }
  this.serviceService.saveForm(this.appCode, this.ServID, this.taskID, this.orgID, JSON.stringify({}), this.docID, this.todoID).subscribe(data=>{
        this.appCode=data[0]
        this.docID=data[1]
        this.todoID=data[2]
        this.serviceService.docID=this.docID
        this.serviceService.todo=this.todoID
        this.serviceService.getAll(this.appCode).subscribe(licenceservice=>{
          this.licenceService=licenceservice
          this.licenceData = this.licenceService.list[0];
          console.log(this.licenceData)
          this.AppNo=this.licenceData.Application_No
          this.serviceService.AppNO=this.AppNo
        
          this.servCode=this.licenceData.Service_ID
          this.servName=this.licenceData.Service_Name
          this.serviceService.sdpID=this.licenceData.SDP_ID
          this.serviceService.servName=this.servName;
          const addTrain=this.AddTraining.value
          this.SaveOrUpdateForm(addTrain)
          
          this.serviceService.disablefins=false
          console.log(this.serviceService.AppNO)
          console.log(this.serviceService.docID)
          console.log(this.serviceService.todo)
        })
      }) 
    }
  SaveOrUpdateForm(training){
    if(this.operation){
      this.serviceService.updateTraining(training).subscribe(res=>{
        const toast = this.notificationsService.success('Success!', 'Training Updated Successfully', {
          timeOut: 3000,
          showProgressBar: true,
          pauseOnHover: true,
          clickToClose: true
      });
      this.refreshList()
      this.operation=false
      this.clearForm()
    },
    error=>{
      const toast = this.notificationsService.error('Error!', 'something went wrong', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
    });
    }
    )}
    else{
      this.serviceService.saveForm(this.appCode, this.ServID, this.taskID, this.orgID, {}, this.docID, this.todoID).subscribe(data=>{
        console.log(data)
        this.appCode=data[0]
        this.serviceService.AppCode=this.appCode
        console.log(this.serviceService.AppCode)
        this.serviceService.docID=this.docID
        console.log(this.serviceService.docID)
        this.serviceService.todo=this.todoID

      })
    this.serviceService.saveTraining(training).subscribe(res=>{
      const toast = this.notificationsService.success('Success!', 'Training Inserted Successfully', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
    });
    this.refreshList()
    this.clearForm()
      this.serviceService.validated=true;
      this.serviceService.disablefins=false;
      },
    error=>{
      const toast = this.notificationsService.error('Error!', 'something went wrong', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
    });
  });
  }
  }
  // SaveOrForm(training){
    
  //     this.serviceService.saveForm(this.appCode, this.ServID, this.taskID, this.orgID, {}, this.docID, this.todoID).subscribe(data=>{
  //       console.log(data)
  //       this.appCode=data[0]
  //       this.serviceService.AppCode=this.appCode
  //       console.log(this.serviceService.AppCode)
  //       this.serviceService.docID=this.docID
  //       console.log(this.serviceService.docID)
  //       this.serviceService.todo=this.todoID

  //     })
  //   this.serviceService.saveTraining(training).subscribe(res=>{
  //     const toast = this.notificationsService.success('Success!', 'Training Inserted Successfully', {
  //       timeOut: 3000,
  //       showProgressBar: true,
  //       pauseOnHover: true,
  //       clickToClose: true
  //   });
  //   this.refreshList()
  //     this.serviceService.validated=true;
  //     this.serviceService.disablefins=false;
  //     },
  //   error=>{
  //     const toast = this.notificationsService.error('Error!', 'something went wrong', {
  //       timeOut: 3000,
  //       showProgressBar: true,
  //       pauseOnHover: true,
  //       clickToClose: true
  //   });
  // });
  // }
  // updateTraining(){
  //   this.serviceService.updateTraining(this.AddTraining.value).subscribe(res=>{
  //       const toast = this.notificationsService.success('Success!', 'Training Updated Successfully', {
  //         timeOut: 3000,
  //         showProgressBar: true,
  //         pauseOnHover: true,
  //         clickToClose: true
  //     });
  //     this.refreshList()
  //     this.operation=false
  //     this.clearForm()
  //   },
  //   error=>{
  //     const toast = this.notificationsService.error('Error!', 'something went wrong', {
  //       timeOut: 3000,
  //       showProgressBar: true,
  //       pauseOnHover: true,
  //       clickToClose: true
  //   });
  //   }
  //   )
  // }
  selectButtonClicked:boolean=false;

  confirm(){
  
    if(this.AddTraining.controls['training_ID'].value!=null&&this.selectButtonClicked){
    this.confirmationService.confirm({
      header: "Confirmation",
      message: 'Are you sure that you want to delete this record?',
      accept: () => {
        this.serviceService.deleteTraining(this.AddTraining.controls['training_ID'].value).subscribe(
          res=>{
            const toast = this.notificationsService.success('Success!', 'Record Deleted Successfully', {
              timeOut: 3000,
              showProgressBar: true,
              pauseOnHover: true,
              clickToClose: true

          });
            this.refreshList(),
            this.clearForm()
            
          }
        )
      }
  });
  }
  else{
    const toast = this.notificationsService.error('Success!', 'Row has not selected..', {
      timeOut: 3000,
      showProgressBar: true,
      pauseOnHover: true,
     
  });
  }

  }
  editItems(id){
    this.selectButtonClicked=true;
    this.serviceService.getTrainingByID(id).subscribe(res=>{
      this.operation=true;
      this.TrainingForUpdate=res as Training
      console.log(this.TrainingForUpdate['trainings'])
      this.AddTraining.controls['training_ID'].setValue(this.TrainingForUpdate['trainings'][0].training_ID);
      this.AddTraining.controls['training_Name'].setValue(this.TrainingForUpdate['trainings'][0].training_Name);
      this.AddTraining.controls['training_Hour'].setValue(this.TrainingForUpdate['trainings'][0].training_Hour);
      this.AddTraining.controls['description'].setValue(this.TrainingForUpdate['trainings'][0].description);
      this.AddTraining.controls['pass_Point'].setValue(this.TrainingForUpdate['trainings'][0].pass_Point);
      this.AddTraining.controls['is_Active'].setValue(this.TrainingForUpdate['trainings'][0].is_Active);
    })
  
  }
  clearForm(){
  this.operation=false
    this.AddTraining.controls['training_ID'].setValue(Guid.create().toString())
    this.AddTraining.controls['training_Name'].setValue('')
    this.AddTraining.controls['training_Hour'].setValue('')
    this.AddTraining.controls['description'].setValue('')
    this.AddTraining.controls['pass_Point'].setValue('')
    this.AddTraining.controls['is_Active'].setValue('')

  }

  alterDescriptionText(){

  }
  onPageChange(event){
    this.config.currentPage = event;
  }
  refreshList(){
    this.serviceService.getTraining().subscribe(data=>{
      this.TrainList=data
      this.TrainList=this.TrainList.trainings
    })
  }

}
