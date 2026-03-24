import { Component, input } from '@angular/core';
import { Employee } from '../../../models/employee.model';

@Component({
  selector: 'app-salary',
  imports: [],
  templateUrl: './salary.html',
  styleUrl: './salary.scss',
})
export class Salary {
  public employees = input.required<Employee[]>();
}
