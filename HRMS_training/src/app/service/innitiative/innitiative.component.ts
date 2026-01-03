import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ServiceService } from '../service.service';

@Component({
  selector: 'app-innitiative',
  templateUrl: './innitiative.component.html',
  styleUrls: ['./innitiative.component.css']
})
export class InnitiativeComponent implements OnInit {
  innitiativeList:any
  HighlightRow : any;  
  ClickedRow:any; 
  innID: string
  searchhText
  p
  constructor(@Inject(MAT_DIALOG_DATA) public data,
  public dialogRef: MatDialogRef<InnitiativeComponent>, public serviceService:ServiceService) {
    this.ClickedRow = function(index){  
      this.HighlightRow = index;  
  }  
   }
    
    ngOnInit() {
      
  //  this.serviceService.AddPlanneTraining.controls['innitiative_ID'].setValue("innitiative_Id")
    this.serviceService.getViewInnititativeAvalableForRequest().subscribe(data=>{
      this.innitiativeList=data
     console.log(this.innitiativeList)
     
    })
  }
  setInnID(innitiative_Id){
    this.serviceService.AddPlanneTraining.controls['innitiative_ID'].setValue(innitiative_Id)
    this.dialogRef.close()
  }
 
  
}
