import { Component, input } from '@angular/core';
import { Employee } from '../../../models/employee.model';

@Component({
  selector: 'app-reports',
  imports: [],
  templateUrl: './reports.html',
  styleUrl: './reports.scss',
})
export class Reports {
  public employees = input.required<Employee[]>();
}
