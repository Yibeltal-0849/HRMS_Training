import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-dynamic-form',
  templateUrl: './dynamic-form.component.html',
  styleUrls: ['./dynamic-form.component.css']
})
export class DynamicFormComponent implements OnInit {

  @Input() fields = [];

  constructor() { }

  ngOnInit() {
    this.fields.forEach((fields) => { fields.key = fields.name.replace(/\s/g, ""); });
  }

}
