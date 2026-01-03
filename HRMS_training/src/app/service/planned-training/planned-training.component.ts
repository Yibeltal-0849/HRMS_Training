import { ChangeDetectorRef, Component, OnInit} from '@angular/core';
import { ServiceService } from '../service.service';
import { Guid } from 'guid-typescript';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NotificationsService } from 'angular2-notifications';
import { PlannedTraining } from 'src/app/shared/planned-training.model';
import { environment } from 'src/environments/environment';
import { ActivatedRoute, Params } from '@angular/router';
import { observable } from 'knockout';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { TrainingDetailComponent } from '../training-detail/training-detail.component';
import { InnitiativeComponent } from '../innitiative/innitiative.component';
import { ConfirmationService } from 'primeng/api';
import { ProviderComponent } from '../provider/provider.component';

@Component({
  selector: 'app-planned-training',
  templateUrl: './planned-training.component.html',
  styleUrls: ['./planned-training.component.css']
})
export class PlannedTrainingComponent implements OnInit {
  error: any = { isError: false, errorMessage: '' };
  error1:any={isError:false,errorMessage:''};
  searchText
  searchhText
  operation=false
  appCode:string
  ServID:string
  taskID:string
  orgID:string
  username:string
  docID:string
  
  todoID:string
  servCode:string;
  vendorList:any;
  AppNo:string;
  servName:string;
  licenceService;
  licenceData: any;
  public id:string
  hrUser:any
  PlanTrainingList:any
  trainList:any
  isValid:boolean=true
  minDate:Date
  tDate:Date
  PlannedTrList:any
  PlanTrainingForUpdate:PlannedTraining
  HighlightRow : any;  
  HighlightRow1 : any;  
  // ClickedRow:any; 
  p
  d
  isvalidl: boolean=true;
  openform:boolean=false
  deleteDisabled: boolean=true;
  constructor(public serviceService:ServiceService, public notificationsService:NotificationsService,
    public confirmationService:ConfirmationService,private cdr: ChangeDetectorRef,
    private activatedRoute: ActivatedRoute, private dialog:MatDialog) { 
      
    } 
selectedPlanId: string | null = null;

ClickedRow1 = (plan: any) => {
  this.selectedPlanId = plan.training_Planed_ID;
  this.HighlightRow=null
};
ClickedRow = function(index){
        this.HighlightRow = index.training_ID; 
         this.selectedPlanId=null 
    } 
  ngOnInit() {
    console.log(this.serviceService.ApplicationNo)
    this.id=Guid.create().toString()
    this.minDate=new Date()
    this.minDate.toISOString().split('T')[0]
    this.tDate = new Date(this.minDate.getTime() + (1000 * 60 * 60 * 24));
    this.refreshApp();
    this.serviceService.getTrainingPlan().subscribe(data=>{
      this.PlanTrainingList=data
      this.PlanTrainingList=this.PlanTrainingList.planed_Trainings
      console.log(this.PlanTrainingList)
    })
    this.serviceService.getTraining().subscribe(data=>{
      this.trainList=data
      this.trainList=this.trainList.trainings
      console.log(this.trainList)
    })
    // this.serviceService.getVendor().subscribe(data=>{
    //   this.vendorList=data
    //   this.vendorList=this.vendorList.procCVendors
    // })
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
     this.serviceService.getAll(this.appCode).subscribe(licenceService=>{
      this.licenceService = licenceService;
      console.log('Licence Service', this.licenceService);
      this.licenceData = this.licenceService.list[0];
      this.ServID=this.licenceData.Service_ID
      this.taskID=this.serviceService.taskID
      this.orgID=this.orgID
      this.username=environment.username
      
      this.docID=this.serviceService.docID
      this.todoID="00000000-0000-0000-0000-000000000000"
      this.appCode=this.licenceData.Licence_Service_ID;
      this.serviceService.getTrainingPlanByAppCode(this.appCode).subscribe(data=>{
        this.PlanTrainingForUpdate=data.planed_Trainings[0] as PlannedTraining
        this.serviceService.AddPlanneTraining.controls['training_Planed_ID'].setValue(this.PlanTrainingForUpdate.training_Planed_ID)
        this.serviceService.AddPlanneTraining.controls['application_Code'].setValue(this.PlanTrainingForUpdate.application_Code)
        this.serviceService.AddPlanneTraining.controls['application_No'].setValue(this.PlanTrainingForUpdate.application_Code)
        this.serviceService.AddPlanneTraining.controls['service_Code'].setValue(this.PlanTrainingForUpdate.application_Code)
        this.serviceService.AddPlanneTraining.controls['service_Name'].setValue(this.PlanTrainingForUpdate.application_Code)
        this.serviceService.AddPlanneTraining.controls['organization_code'].setValue(this.PlanTrainingForUpdate.organization_code)
        this.serviceService.AddPlanneTraining.controls['training_ID'].setValue(this.PlanTrainingForUpdate.training_ID)
        this.serviceService.AddPlanneTraining.controls['training_Name'].setValue(this.PlanTrainingForUpdate.training_Name)
        this.serviceService.AddPlanneTraining.controls['application_Start_Date'].setValue(this.PlanTrainingForUpdate.application_Start_Date)
        this.serviceService.AddPlanneTraining.controls['application_End_Date'].setValue(this.PlanTrainingForUpdate.application_End_Date)
        this.serviceService.AddPlanneTraining.controls['training_Start_Date'].setValue(this.PlanTrainingForUpdate.training_Start_Date)
        this.serviceService.AddPlanneTraining.controls['training_End_Date'].setValue(this.PlanTrainingForUpdate.training_End_Date)
        this.serviceService.AddPlanneTraining.controls['start_Hour'].setValue(this.PlanTrainingForUpdate.start_Hour)
        this.serviceService.AddPlanneTraining.controls['end_Hour'].setValue(this.PlanTrainingForUpdate.end_Hour)
        this.serviceService.AddPlanneTraining.controls['training_Provider_ID'].setValue(this.PlanTrainingForUpdate.training_Provider_ID)
        this.serviceService.AddPlanneTraining.controls['location'].setValue(this.PlanTrainingForUpdate.location)
        this.serviceService.AddPlanneTraining.controls['innitiative_ID'].setValue(this.PlanTrainingForUpdate.innitiative_ID)
        this.serviceService.AddPlanneTraining.controls['requrementOf_Tranee'].setValue(this.PlanTrainingForUpdate.requrementOf_Tranee)
        this.operation=true
      },
      err=>{
        this.appCode="00000000-0000-0000-0000-000000000000"
        this.ServID=this.serviceService.servID
        this.taskID=this.serviceService.taskID
        this.orgID=this.orgID
        this.username=environment.username
        
        this.docID="00000000-0000-0000-0000-000000000000"
        this.todoID="00000000-0000-0000-0000-000000000000"
      })
     })
    }  
    this.serviceService.AddPlanneTraining  = new FormGroup({
      training_Planed_ID: new FormControl(this.id),
      application_Code: new FormControl(),
      application_No: new FormControl(),
      service_Code: new FormControl(),
      service_Name: new FormControl(),
      organization_code: new FormControl(),
      training_ID: new FormControl(),
       training_Name: new FormControl(),
      application_Start_Date: new FormControl(),
      application_End_Date: new FormControl(),
      training_Start_Date: new FormControl(),
      training_End_Date: new FormControl(),
      start_Hour: new FormControl(),
      end_Hour: new FormControl(),
      training_Provider_ID: new FormControl(),
      location: new FormControl(),
      requrementOf_Tranee:new FormControl(),
      innitiative_ID:new FormControl()
    });
  }
  compareTwoDates(){
   if(new Date( this.serviceService.AddPlanneTraining.controls['application_End_Date'].value)<new Date( this.serviceService.AddPlanneTraining.controls['application_Start_Date'].value)){
     this.error = { isError: true, errorMessage: ' application end Date cant before start date' };
     this.isvalidl = true;
   } else {
     this.error = { isError: false, errorMessage: '' };
     this.isvalidl = false;
     
   }
   console.log( this.serviceService.AddPlanneTraining.controls['training_Start_Date'],"hhhhhhhh")
  }
   compareTwoDates1(){
  if (new Date(this.serviceService.AddPlanneTraining.controls['training_Start_Date'].value) < new Date(this.serviceService.AddPlanneTraining.controls['application_Start_Date'].value)) {
    this.error1 = { isError: true, errorMessage: ' training Start Date cant before Application start date' };
    this.isvalidl = true;
  } else {
    this.error1 = { isError: false, errorMessage: '' };
    this.isvalidl = false;
     
  }
   console.log( this.serviceService.AddPlanneTraining.controls['training_Start_Date'],"hhhhhhhh1")
 
}

  clearForm(){
     console.log("New button clicked")
    this.serviceService.AddPlanneTraining.controls['training_Planed_ID'].setValue(Guid.create().toString());
    this.serviceService.AddPlanneTraining.controls['training_ID'].setValue('')
    this.serviceService.AddPlanneTraining.controls['training_Name'].setValue('')
    this.serviceService.AddPlanneTraining.controls['application_Start_Date'].setValue('');
    this.serviceService.AddPlanneTraining.controls['application_End_Date'].setValue('');
    this.serviceService.AddPlanneTraining.controls['training_End_Date'].setValue('');
    this.serviceService.AddPlanneTraining.controls['start_Hour'].setValue('')
    this.serviceService.AddPlanneTraining.controls['end_Hour'].setValue('')
    this.serviceService.AddPlanneTraining.controls['training_Provider_ID'].setValue('')
    this.serviceService.AddPlanneTraining.controls['location'].setValue('');
    this.serviceService.AddPlanneTraining.controls['innitiative_ID'].setValue('');
    this.serviceService.AddPlanneTraining.controls['requrementOf_Tranee'].setValue('');
    this.operation=false
    // this.openform=false
    this.deleteDisabled=true
  }
  submitForm(){
   if (new Date(this.serviceService.AddPlanneTraining.controls['training_Start_Date'].value) < new Date(this.serviceService.AddPlanneTraining.controls['application_Start_Date'].value)) {
   const toast = this.notificationsService.warn('Warning!', 'training Start Date cant before Application start date', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
      });
    return;
  } 
  if(new Date( this.serviceService.AddPlanneTraining.controls['application_End_Date'].value)<new Date( this.serviceService.AddPlanneTraining.controls['application_Start_Date'].value)){
     const toast = this.notificationsService.warn('Warning!', 'application end Date cant before start date', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
      }); 
     return;
   } 
    if(this.serviceService.AddPlanneTraining.controls['innitiative_ID'].value==null||this.serviceService.AddPlanneTraining.controls['innitiative_ID'].value=="" || this.serviceService.AddPlanneTraining.controls['innitiative_ID'].value==undefined){
      const toast = this.notificationsService.warn('innitiative_ID can not be null',{
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
      }); 
    }
     
    else{
    console.log("success")
      if(this.serviceService.AddPlanneTraining.controls['application_Code'].value==null){
        
      this.serviceService.saveForm(this.appCode, this.ServID, this.taskID, this.orgID,{}, this.docID, this.todoID).subscribe(data=>{
        this.appCode=data[0]
        this.docID=data[1]
        this.todoID=data[2]
        this.serviceService.docID=this.docID
        this.serviceService.todo=this.todoID
        this.serviceService.AddPlanneTraining.controls['application_Code'].setValue(this.appCode)
        this.serviceService.getAll(this.appCode).subscribe(licenceservice=>{
          this.licenceService=licenceservice
          this.licenceData = this.licenceService.list[0];
          this.AppNo=this.licenceData.Application_No
          this.serviceService.AppNO=this.AppNo
          this.servCode=this.licenceData.Service_ID
          this.servName=this.licenceData.Service_Name
          this.serviceService.servName=this.servName;
          this.serviceService.AddPlanneTraining.controls['service_Code'].setValue(this.servCode)
          this.serviceService.AddPlanneTraining.controls['service_Name'].setValue(this.servName)
          this.serviceService.AddPlanneTraining.controls['application_No'].setValue(this.AppNo)
          this.serviceService.AddPlanneTraining.controls['organization_code'].setValue(this.orgID)
          const empReq=this.serviceService.AddPlanneTraining.value
          this.saveForm(empReq)
          this.serviceService.disablefins=false
          console.log(this.serviceService.AppNO)
          console.log(this.serviceService.docID)
          console.log("service name",this.serviceService.servName)
          console.log(this.serviceService.todo)
        })
      }) 
    }
    else{
          const empReq=this.serviceService.AddPlanneTraining.value
          this.saveForm(empReq)
          console.log(this.serviceService.AppNO)
          console.log(this.serviceService.docID)
          console.log(this.serviceService.todo)
    }
}}

  saveForm(planTrain){
    if(!this.operation){
    this.serviceService.saveTrainingPlan(planTrain).subscribe(res=>{
      const toast = this.notificationsService.success('Success!', 'Training Plan Inserted', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
      });
      this.refreshApp()
      this.openform=false
      this.operation=true
      this.serviceService.validated=true;
      this.serviceService.disablefins=false
      this.id=Guid.create().toString()
      this.serviceService.AddPlanneTraining.controls['training_Planed_ID'].setValue(this.id)
    
    },
    error=>{
      const toast = this.notificationsService.error('Error!', 'something went wrong', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
      });
    })
    
    
    
  }
  else{

    this.serviceService.updateTrainingPlan(planTrain).subscribe(res=>{
      const toast = this.notificationsService.success('Success!', 'Training Plan Updated', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
      });
      this.refreshApp();
      this.openform=false
      this.operation=true
      this.serviceService.disablefins=false
      },
    error=>{
      const toast = this.notificationsService.error('Error!', 'something went wrong', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
      });
    })
  }
  }
  
  setPlanId(id:string,name:string){
    this.clearForm();
    const dialogConfig = new MatDialogConfig()
    dialogConfig.autoFocus=true
    dialogConfig.disableClose=false
    dialogConfig.width='40%'
    dialogConfig.data ={id}
    this.dialog.open(TrainingDetailComponent, dialogConfig)
    this.serviceService.AddPlanneTraining.controls['training_ID'].setValue(id)
    this.serviceService.AddPlanneTraining.controls['training_Name'].setValue(name)
    this.openform=true
    this.operation=false
  }
  chooseInnitiaive(){
    const dialogConfig = new MatDialogConfig()
    dialogConfig.autoFocus=true
    dialogConfig.disableClose=false
    dialogConfig.width='70%'
    dialogConfig.data ={}
    this.dialog.open(InnitiativeComponent, dialogConfig)
  }
    chooseProvider(){
    const dialogConfig = new MatDialogConfig()
    dialogConfig.autoFocus=true
    dialogConfig.disableClose=false
    dialogConfig.width='70%'
    dialogConfig.data ={}
    this.dialog.open(ProviderComponent, dialogConfig)
  }
  selectItem(id:string){
    this.operation=true
    this.openform=true
    this.deleteDisabled=false
    this.serviceService.getTrainingPlanByID(id).subscribe(data=>{
      this.PlanTrainingForUpdate=data.planed_Trainings[0] as PlannedTraining
      this.serviceService.AddPlanneTraining.controls['training_Planed_ID'].setValue(this.PlanTrainingForUpdate.training_Planed_ID)
      this.serviceService.AddPlanneTraining.controls['application_Code'].setValue(this.PlanTrainingForUpdate.application_Code)
      this.serviceService.AddPlanneTraining.controls['application_No'].setValue(this.PlanTrainingForUpdate.application_No)
      this.serviceService.AddPlanneTraining.controls['service_Code'].setValue(this.PlanTrainingForUpdate.service_Code)
      this.serviceService.AddPlanneTraining.controls['service_Name'].setValue(this.PlanTrainingForUpdate.service_Name)
      this.serviceService.AddPlanneTraining.controls['organization_code'].setValue(this.PlanTrainingForUpdate.organization_code)
      this.serviceService.AddPlanneTraining.controls['training_ID'].setValue(this.PlanTrainingForUpdate.training_ID)
      this.serviceService.AddPlanneTraining.controls['training_Name'].setValue(this.PlanTrainingForUpdate.training_Name)
      
      this.serviceService.AddPlanneTraining.controls['application_Start_Date'].setValue(this.PlanTrainingForUpdate.application_Start_Date)
      this.serviceService.AddPlanneTraining.controls['application_End_Date'].setValue(this.PlanTrainingForUpdate.application_End_Date)
      this.serviceService.AddPlanneTraining.controls['innitiative_ID'].setValue(this.PlanTrainingForUpdate.innitiative_ID)
      this.serviceService.AddPlanneTraining.controls['training_Start_Date'].setValue(this.PlanTrainingForUpdate.training_Start_Date)
      this.serviceService.AddPlanneTraining.controls['training_End_Date'].setValue(this.PlanTrainingForUpdate.training_End_Date)
      this.serviceService.AddPlanneTraining.controls['start_Hour'].setValue(this.PlanTrainingForUpdate.start_Hour)
      this.serviceService.AddPlanneTraining.controls['end_Hour'].setValue(this.PlanTrainingForUpdate.end_Hour)
      this.serviceService.AddPlanneTraining.controls['training_Provider_ID'].setValue(this.PlanTrainingForUpdate.training_Provider_ID)
      this.serviceService.AddPlanneTraining.controls['location'].setValue(this.PlanTrainingForUpdate.location)
      this.serviceService.AddPlanneTraining.controls['requrementOf_Tranee'].setValue(this.PlanTrainingForUpdate.requrementOf_Tranee)
    })
   this. compareTwoDates()
   this. compareTwoDates1()
  }

  confirm(){
  
    if(this.serviceService.AddPlanneTraining.controls['training_Planed_ID'].value!=null){
    this.confirmationService.confirm({
      header: "Confirmation",
      message: 'Are you sure that you want to delete this record?',
      accept: () => {
        this.serviceService.deletegetTrainingPlan(this.serviceService.AddPlanneTraining.controls['training_Planed_ID'].value).subscribe(
          res=>{
            const toast = this.notificationsService.success('Success!', 'Record Deleted Successfully', {
              timeOut: 3000,
              showProgressBar: true,
              pauseOnHover: true,
              clickToClose: true
          });
           this.refreshApp()
          },(err)=>{
            if(err.error.includes('The DELETE statement conflicted with the REFERENCE constraint')){
                  const toast = this.notificationsService.error('Error!', 'Can not delete it', {
      timeOut: 3000,
      showProgressBar: true,
      pauseOnHover: true,
      clickToClose: true
  });
            }else{
             const toast = this.notificationsService.error('Error!', 'Some thing went wrong', {
      timeOut: 3000,
      showProgressBar: true,
      pauseOnHover: true,
      clickToClose: true
  });}
          }
        )
      }
  });
  }
  else{
    const toast = this.notificationsService.error('error!', 'Row has not selected..', {
      timeOut: 3000,
      showProgressBar: true,
      pauseOnHover: true,
      clickToClose: true
  });
  }

  }
  refreshApp(){
    this.serviceService.getTrainingPlan().subscribe(data=>{
      this.PlannedTrList=data
      
      this.PlannedTrList=this.PlannedTrList.planed_Trainings
      console.log(this.PlannedTrList)
    })
  }
}
