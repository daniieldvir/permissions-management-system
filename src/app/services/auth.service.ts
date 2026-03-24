import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { RoleTypeEnum } from '../components/enums/role-type.enum';
import { Employee } from '../models/employee.model';
import { RoleType } from '../types/role-type.type';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  public currentUser = signal<Employee | null>(null);
  public allEmployees = signal<Employee[]>([]);

  initData(): Observable<Employee[]> {
    const employees = this.http.get<Employee[]>('assets/data/employees.json');
    employees.subscribe((employees) => {
      this.allEmployees.set(employees);
      console.log('allEmployees', this.allEmployees());
    });
    return employees;
  }

  loginAsRole(roleId: RoleType) {
    const allEmployees = this.allEmployees();
    const employeesByRole = allEmployees.filter((emp) => emp.roleId === roleId);
    let foundUser: Employee | undefined = employeesByRole[0];

    if (roleId === RoleTypeEnum.TEAM_LEAD) {
      foundUser = employeesByRole.find((teamLead) =>
        allEmployees.some((employee) => employee.managerId === teamLead.id),
      );
    }

    if (roleId === RoleTypeEnum.EMPLOYEE) {
      foundUser = employeesByRole.find((employee) => !!employee.managerId);
    }

    if (foundUser) {
      this.currentUser.set(foundUser);
    } else {
      console.error('No user found with role:', roleId);
    }
  }
}
