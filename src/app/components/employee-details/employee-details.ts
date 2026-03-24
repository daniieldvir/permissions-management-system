import { Component, input, model } from '@angular/core';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-details',
  imports: [],
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.scss',
})
export class EmployeeDetails {
  public employee = input.required<Employee>();
  public isOpen = model<boolean>(false);

  public closePopup() {
    this.isOpen.set(false);
  }
}
