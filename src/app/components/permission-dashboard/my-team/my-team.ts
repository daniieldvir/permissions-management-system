import { Component, effect, input, model, signal } from '@angular/core';
import { CreditCard, Eye, Users } from 'lucide-angular';
import { Employee } from '../../../models/employee.model';
import { EmployeeDetails } from '../../employee-details/employee-details';
import { RoleTypeEnum } from '../../enums/role-type.enum';
import { Button } from '../../UI/button/button';

@Component({
  selector: 'app-my-team',
  imports: [Button, EmployeeDetails],
  templateUrl: './my-team.html',
  styleUrl: './my-team.scss',
})
export class MyTeam {
  public employees = input.required<Employee[]>();
  public currentUser = input.required<Employee>();
  public RoleTypeEnum = RoleTypeEnum;
  public CreditCard = CreditCard;
  public Users = Users;
  public Eye = Eye;

  public employeeDetails = signal<Employee | null>(null);
  public isDetailsPopupOpen = model<boolean>(false);
   

  constructor() {
    effect(() => {
      if (!this.isDetailsPopupOpen()) {
        this.employeeDetails.set(null);
      }
    });
  }

  public handleSeeEmployeeDetails(employee: Employee) {
    this.employeeDetails.set(employee);
    this.isDetailsPopupOpen.set(true);
  }
}
