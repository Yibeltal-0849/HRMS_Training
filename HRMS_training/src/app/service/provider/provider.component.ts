import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ServiceService } from '../service.service';

@Component({
  selector: 'app-provider',
  templateUrl: './provider.component.html',
  styleUrls: ['./provider.component.css']
})
export class ProviderComponent implements OnInit {
 vendorList:any;
  HighlightRow : any;  
  ClickedRow:any; 
  innID: string
  searchhText
  p
  constructor(@Inject(MAT_DIALOG_DATA) public data,
  public dialogRef: MatDialogRef<ProviderComponent>, public serviceService:ServiceService) {
    this.ClickedRow = function(index){  
      this.HighlightRow = index;  
  }  
   }
    
    ngOnInit() {
       this.serviceService.AddPlanneTraining.controls['training_Provider_ID'].setValue("proyet")
   this.serviceService.getVendor().subscribe(data=>{
      this.vendorList=data
      this.vendorList=this.vendorList.procCVendors
     
    })
  }
  setInnID(name){
    this.serviceService.AddPlanneTraining.controls['training_Provider_ID'].setValue(name)
    this.dialogRef.close()
  }
 
  
}
