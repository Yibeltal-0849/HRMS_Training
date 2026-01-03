import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { MatDialogConfig, MatDialog } from '@angular/material/dialog';

import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ServiceService } from 'src/app/service/service.service';
import { ConfirmationService } from 'primeng/api';
import { NotificationsService } from 'angular2-notifications';
import { PlannedTrainingComponent } from 'src/app/service/planned-training/planned-training.component';
import { PlannedTraining } from 'src/app/shared/planned-training.model';
import { TrainingApplication } from 'src/app/shared/training-application.model';
import { environment } from 'src/environments/environment';
import { Employee } from 'src/app/shared/employee.model';
import { TrainingDetailComponent } from 'src/app/service/training-detail/training-detail.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-training-approval',
  templateUrl: './training-approval.component.html',
  styleUrls: ['./training-approval.component.css'],
  providers: [DatePipe]
})
export class TrainingApprovalComponent implements OnInit {
  training_Status:any
  AddTrainingApplicaton:FormGroup
  trainPlan:any
  trainApplist:any
  operation:boolean=false
  trainAppId:string
  emp:any
  empID:any
  trainAppStatus:any
  appCode:string
  ServID:string
  taskID:string
  orgID:string
  username:string
  docID:string
  isTaken;
  todoID:string
  servCode:string;
  vendorList:any;
  AppNo:string;
  servName:string;
  licenceService;
  licenceData: any;
  hrUser:any
  ID:any
  ta: any
  tp
  t
  p
  HighlightRow : any;  
  ClickedRow: any;
  
  trainAppForUpdate:TrainingApplication
  
  config: any = {
    itemsPerPage: 1,
    currentPage: 1,
  };

  
    get Email(){
      return this.AddTrainingApplicaton.get('email')
      }
    get pnumber(){
      return this.AddTrainingApplicaton.get('phone_Number')
      }
  constructor(private dialog: MatDialog, private serviceService: ServiceService, 
     private datepipe: DatePipe,
     private confirmationService: ConfirmationService, public notificationsService:NotificationsService, ) {
      this.ClickedRow = function(index){  
        this.HighlightRow = index;  
    } 

      }
 

  ngOnInit(): void {
    this.serviceService.disablefins=true
    this.serviceService.getUserInfoByUserName(environment.username).subscribe(uname=>{
      this.hrUser=uname[0]
      this.orgID=this.hrUser.organization_code
      this.empID=this.hrUser.employee_Id
      this.AddTrainingApplicaton.controls['employee_ID'].setValue(this.empID)
      this.serviceService.getEmployeeByID(this.empID).subscribe(res=>{
        this.emp=res as Employee
        this.emp=this.emp['c_Employees'][0]
        this.AddTrainingApplicaton.controls['first_Name'].setValue(this.emp.fName)
        this.AddTrainingApplicaton.controls['last_Name'].setValue(this.emp.lName)
      })
      this.serviceService.getTrainingStatus().subscribe(data=>{
      this.training_Status=data;
      this.training_Status=this.training_Status
    })
    })

    
    this.serviceService.getTrainingApplicationALl().subscribe(data=>{
      this.trainPlan=data
      this.trainPlan = this.trainPlan.training_Applications
        console.log('from Menu ::',this.trainPlan)
    })
   
    this.serviceService.getApplicationStatus().subscribe(res=>{
      this.trainAppStatus=res
    })
    // this.refreshList()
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
      this.ServID=this.serviceService.servID

      this.taskID=this.serviceService.taskID
      this.orgID=this.orgID
      this.username=environment.username
  
      this.docID=this.serviceService.docID
      this.todoID="00000000-0000-0000-0000-000000000000"
      this.appCode=this.licenceData.Licence_Service_ID;
     })
    }  
    this.AddTrainingApplicaton  = new FormGroup({
      training_Planed_ID: new FormControl(),
      employee_ID: new FormControl(),
      first_Name: new FormControl(),
      last_Name: new FormControl(),
      your_Application: new FormControl(),
      end_Date: new FormControl(new Date().toISOString().substring(0,10)),
      phone_Number: new FormControl('', [
        Validators.required,
        Validators.pattern("^[+]+((\\251-?)|0)?[0-9]{12}$")]),
      email: new FormControl('',[
        Validators.required,
        Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]),
      iS_Submited: new FormControl(),
      training_Application_Status: new FormControl(),
      application_Evaluation_result:new FormControl()
    });
  }
  
  clearForm(){
    this.AddTrainingApplicaton.controls['training_Planed_ID'].setValue('');
    this.AddTrainingApplicaton.controls['your_Application'].setValue('');
    this.AddTrainingApplicaton.controls['email'].setValue('');
    this.AddTrainingApplicaton.controls['phone_Number'].setValue('');

  }
  submitForm(){
    if(this.appCode==""||this.appCode==undefined){
      this.appCode='00000000-0000-0000-0000-000000000000';
    }
    if(this.orgID==""||this.orgID==undefined){
      this.orgID='1e60f3a1-7017-47bf-95f4-f0e47c793c72';
    }
    this.serviceService.saveForm(this.appCode, this.ServID, this.taskID, this.orgID, JSON.stringify({}), this.docID, this.todoID).subscribe(data=>{
      this.appCode=data[0]
      this.docID=data[1]
      this.todoID=data[2]
      this.serviceService.AppCode=this.appCode
      this.serviceService.docID=this.docID
      this.serviceService.todo=this.todoID
      this.serviceService.AppCode=this.appCode;
      this.serviceService.getAll(this.appCode).subscribe(licenceservice=>{
        this.licenceService=licenceservice
        this.licenceData = this.licenceService.list[0];
        console.log(this.licenceData)
        this.AppNo=this.licenceData.Application_No
        this.serviceService.licenseServID=this.licenceData.Licence_Service_ID
        this.serviceService.AppNO=this.AppNo
        this.servCode=this.licenceData.Service_ID
        this.servName=this.licenceData.Service_Name
        this.serviceService.sdpID=this.licenceData.SDP_ID;
        this.serviceService.servName=this.servName;
        this.serviceService.disablefins=false
        console.log("service appNo",this.serviceService.AppNO)
        console.log(this.serviceService.docID)
        console.log(this.serviceService.todo)
        console.log("servicde sdp",this.serviceService.sdpID)
        console.log("Servie name",this.serviceService.servName);
      })
    }) 
    const trainApp = this.AddTrainingApplicaton.value
    this.SaveOrUpdateForm(trainApp)
  }
  SaveOrUpdateForm(trainApplication){
    if(this.operation){
      this.serviceService.updateTrainingApplication(trainApplication).subscribe(res=>{
        const toast = this.notificationsService.success('Success!', 'Training Application Updated', {
          timeOut: 3000,
          showProgressBar: true,
          pauseOnHover: true,
          clickToClose: true
      });
      this.operation=false
      this.refreshList();
      this.serviceService.validated=true;
      this.serviceService.disablefins=false
    },
    error=>{
      const toast = this.notificationsService.error('Error!', 'something went wrong1', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
    });
    }
    )}
    else{
      this.serviceService.AppCode=this.appCode
      console.log(this.serviceService.AppCode)
      this.serviceService.docID=this.docID
      console.log(this.serviceService.docID)
      this.serviceService.todo=this.todoID
    this.serviceService.updateTrainingApplication(trainApplication).subscribe(res=>{
      const toast = this.notificationsService.success('Success!', 'Training Application Updated', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
    });
    this.refreshList()
      this.serviceService.disablefins=false
      this.serviceService.validated=true;
      },
    error=>{
      const toast = this.notificationsService.error('Error!', 'Cannot insert duplicate PRIMARY KEY', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
    });
  });
  }
  }
  confirm(){
    if(this.AddTrainingApplicaton.controls['training_Planed_ID'].value!=null && this.AddTrainingApplicaton.controls['employee_ID'].value!=null){
      this.confirmationService.confirm({
        header: "Confirmation",
        message: 'Are you sure that you want to delete this record?',
        accept: () => {
          this.serviceService.deleteTrainingApplication(this.AddTrainingApplicaton.controls['training_Planed_ID'].value, this.AddTrainingApplicaton.controls['employee_ID'].value).subscribe(
            res=>{
              const toast = this.notificationsService.success('Success!', 'Record Deleted Successfully', {
                timeOut: 3000,
                showProgressBar: true,
                pauseOnHover: true,
                clickToClose: true
            });
              
            }
          )
        }
    });
    }
    else{
      const toast = this.notificationsService.error('error!', 'Record Deleted Successfully', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
    });
    }
  }

  // addPlanTrain(planTrain:PlannedTraining){
  //   const dialogConfig= new MatDialogConfig()
  //   dialogConfig.autoFocus=true
  //   dialogConfig.disableClose=true
  //   dialogConfig.width="55%"
  //   dialogConfig.height="100%"
  //   dialogConfig.data={planTrain}
  //   this.dialog.open(PlannedTrainingComponent, dialogConfig)
  // }
  onPageChange(event){
    this.config.currentPage = event;
  }

  setPlanId(planId){
    
     this.serviceService.getTrainingApplicationById(planId).subscribe(res=>{
      console.log("Trainging ID,",res)
      this.trainAppForUpdate=res as TrainingApplication
      console.log(this.trainAppForUpdate);
      console.log(this.trainAppForUpdate['training_Applications']);
      console.log("Training Planned ID",this.trainAppForUpdate['training_Applications'][0].training_Planed_ID)
      this.AddTrainingApplicaton.controls['training_Planed_ID'].setValue(this.trainAppForUpdate['training_Applications'][0].training_Planed_ID);
      this.AddTrainingApplicaton.controls['employee_ID'].setValue(this.trainAppForUpdate['training_Applications'][0].employee_ID);
      this.AddTrainingApplicaton.controls['first_Name'].setValue(this.trainAppForUpdate['training_Applications'][0].first_Name);
      this.AddTrainingApplicaton.controls['last_Name'].setValue(this.trainAppForUpdate['training_Applications'][0].last_Name);
      this.AddTrainingApplicaton.controls['your_Application'].setValue(this.trainAppForUpdate['training_Applications'][0].your_Application);
      this.AddTrainingApplicaton.controls['end_Date'].setValue( this.datepipe.transform(this.trainAppForUpdate['training_Applications'][0].end_Date,'yyyy-MM-dd'));
      this.AddTrainingApplicaton.controls['phone_Number'].setValue(this.trainAppForUpdate['training_Applications'][0].phone_Number);
      this.AddTrainingApplicaton.controls['email'].setValue(this.trainAppForUpdate['training_Applications'][0].email);
      this.AddTrainingApplicaton.controls['iS_Submited'].setValue(this.trainAppForUpdate['training_Applications'][0].iS_Submited);
      this.AddTrainingApplicaton.controls['training_Application_Status'].setValue(this.trainAppForUpdate['training_Applications'][0].training_Application_Status);
      this.AddTrainingApplicaton.controls['application_Evaluation_result'].setValue(this.trainAppForUpdate['training_Applications'][0].application_Evaluation_result);
    })
     
  }
  editItems(id){
    this.serviceService.getTrainingApplicationById(id).subscribe(res=>{
      this.operation=true;
      console.log("Trainging ID,",res)
      this.trainAppForUpdate=res as TrainingApplication
      console.log(this.trainAppForUpdate);
      console.log(this.trainAppForUpdate['training_Applications']);
      console.log("Training Planned ID",this.trainAppForUpdate['training_Applications'][0].training_Planed_ID)
      this.AddTrainingApplicaton.controls['training_Planed_ID'].setValue(this.trainAppForUpdate['training_Applications'][0].training_Planed_ID);
      this.AddTrainingApplicaton.controls['employee_ID'].setValue(this.trainAppForUpdate['training_Applications'][0].employee_ID);
      this.AddTrainingApplicaton.controls['first_Name'].setValue(this.trainAppForUpdate['training_Applications'][0].first_Name);
      this.AddTrainingApplicaton.controls['last_Name'].setValue(this.trainAppForUpdate['training_Applications'][0].last_Name);
      this.AddTrainingApplicaton.controls['your_Application'].setValue(this.trainAppForUpdate['training_Applications'][0].your_Application);
      this.AddTrainingApplicaton.controls['end_Date'].setValue(this.datepipe.transform(this.trainAppForUpdate['training_Applications'][0].end_Date, 'yyyy-MM-dd'));
      this.AddTrainingApplicaton.controls['phone_Number'].setValue(this.trainAppForUpdate['training_Applications'][0].phone_Number);
      this.AddTrainingApplicaton.controls['email'].setValue(this.trainAppForUpdate['training_Applications'][0].email);
      this.AddTrainingApplicaton.controls['iS_Submited'].setValue(this.trainAppForUpdate['training_Applications'][0].iS_Submited);
      this.AddTrainingApplicaton.controls['training_Application_Status'].setValue(this.trainAppForUpdate['training_Applications'][0].training_Application_Status);
      this.AddTrainingApplicaton.controls['application_Evaluation_result'].setValue(this.trainAppForUpdate['training_Applications'][0].application_Evaluation_result);
    })
  }
  refreshList(){
    this.serviceService.getTrainingApplication().subscribe(data=>{
      this.trainApplist=data
      this.trainApplist=this.trainApplist.training_Applications
    })
  }
  onOptionsSelected(event){
    const value = event.target.value;
    this.serviceService.getEmployeeByID(value).subscribe(res=>{
      this.emp=res
      this.emp=this.emp.c_Employees[0]
      this.AddTrainingApplicaton.controls['first_Name'].setValue(this.emp.fName);
      this.AddTrainingApplicaton.controls['last_Name'].setValue(this.emp.lName);
    })
  }
}

