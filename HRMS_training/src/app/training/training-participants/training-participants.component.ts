import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { Guid } from 'guid-typescript';
import { ServiceService } from 'src/app/service/service.service';
import { ConfirmationService } from 'primeng/api';
import { NotificationsService } from 'angular2-notifications';
import { Employee } from 'src/app/shared/employee.model';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-training-participants',
  templateUrl: './training-participants.component.html',
  styleUrls: ['./training-participants.component.css']
})
export class TrainingParticipantsComponent implements OnInit {
  AddParticipant:FormGroup
  operation:boolean=false
  public id:Guid
  participantId:string
  trainApplist:any
  Employee:Employee
  HighlightRow : any;  
  ClickedRow:any;
  p
constructor(public serviceService:ServiceService, public notificationsService:NotificationsService,
   public confirmationService:ConfirmationService,) { 
    this.ClickedRow = function(index){  
      this.HighlightRow = index;  
  }  
   }
  ngOnInit(): void {
    this.serviceService.getTrainingApplication().subscribe(data=>{
      this.trainApplist=data.training_Applications
      
    })
    this.AddParticipant  = new FormGroup({
      training_Planed_ID: new FormControl(),
      employee_ID: new FormControl(),
      full_Name: new FormControl(),
      iS_Approved: new FormControl(),
      approved_By: new FormControl(),
      remark: new FormControl(),
      result: new FormControl(),
    });
  }
  clearForm(){
    this.operation=false;
    this.AddParticipant.controls['training_Planed_ID'].setValue("");
    this.AddParticipant.controls['employee_ID'].setValue("");
    this.AddParticipant.controls['full_Name'].setValue("");
    this.AddParticipant.controls['iS_Approved'].setValue("");
    this.AddParticipant.controls['approved_By'].setValue("");
    this.AddParticipant.controls['remark'].setValue("");
    this.AddParticipant.controls['result'].setValue("");
  }
  submitForm(){
    const participnant = this.AddParticipant.value
    this.SaveOrUpdateForm(participnant)
  }
  SaveOrUpdateForm(particip){
    if(this.operation){
      this.serviceService.updateTrainingParticipant(particip).subscribe(res=>{
        const toast = this.notificationsService.success('Success!', 'Trainee Updated Successfully', {
          timeOut: 3000,
          showProgressBar: true,
          pauseOnHover: true,
          clickToClose: true
      });
      this.operation=false
      this.clearForm()
      this.serviceService.disablefins=false
      this.serviceService.validated=true;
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
    this.serviceService.saveTrainingParticipant(particip).subscribe(res=>{
      const toast = this.notificationsService.success('Success!', 'Trainee Inserted Successfully', {
        timeOut: 3000,
        showProgressBar: true,
        pauseOnHover: true,
        clickToClose: true
    });
    this.clearForm();
    this.serviceService.disablefins=false
    this.serviceService.validated=true;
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
  confirm(){
    if(this.AddParticipant.controls['employee_ID'].value!=null){
    this.confirmationService.confirm({
      header: "Confirmation",
      message: 'Are you sure that you want to delete this record?',
      accept: () => {
        this.serviceService.deleteTraining(this.AddParticipant.controls['employee_ID'].value).subscribe(
          res=>{
            const toast = this.notificationsService.warn('Success!', 'Record Deleted Successfully', {
              timeOut: 3000,
              showProgressBar: true,
              pauseOnHover: true,
              clickToClose: true
          });
            this.clearForm()
          }
        )
      }
  });
  }
  else{
    const toast = this.notificationsService.warn('Success!', 'Record Deleted Successfully', {
      timeOut: 3000,
      showProgressBar: true,
      pauseOnHover: true,
      clickToClose: true
  });
  }
}

}
