import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Training } from 'src/app/shared/training.model';
import { ServiceService } from '../service.service';

@Component({
  selector: 'app-training-detail',
  templateUrl: './training-detail.component.html',
  styleUrls: ['./training-detail.component.css']
})
export class TrainingDetailComponent implements OnInit {
  trainDetail:Training
  IDIsTaken:boolean;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data,
    public dialogRef: MatDialogRef<TrainingDetailComponent>, public serviceService:ServiceService
  ) {  
    console.log("Trining ID",this.data.id,"Is Taken",this.data.isTakenID)
    this.serviceService.getTrainingByID(this.data.id).subscribe(data=>{
      this.trainDetail=data['trainings'][0]
      console.log(this.trainDetail)
    })
  }
  ngOnInit() {
  
    
  }

}
