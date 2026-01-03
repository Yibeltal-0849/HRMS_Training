import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dynamic-action-buttons',
  templateUrl: './dynamic-action-buttons.component.html'
})
export class DynamicActionButtonsComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }
  createNew(){
    console.log("new")
  }
}
