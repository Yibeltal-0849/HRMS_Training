import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'app-dynamic-table',
  templateUrl: './dynamic-table.component.html'
})
export class DynamicTableComponent implements OnInit {

  @Input() headers = [];
  @Input() rows = [];

  constructor() { }

  ngOnInit() {
  }

}
