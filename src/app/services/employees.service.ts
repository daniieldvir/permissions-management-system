import { computed, inject, Injectable } from '@angular/core';
import { RoleTypeEnum } from '../components/enums/role-type.enum';
import { AuthService } from './auth.service';


@Injectable({
  providedIn: 'root',
})
export class EmployeesService {
  private readonly authService = inject(AuthService);
  public employees = computed(() => this.authService.allEmployees());
  public currentUser = computed(() => this.authService.currentUser());

  public employeesForLoggedInUser = computed(() => {
    const currentUser = this.currentUser();
    const allEmployees = this.employees();
    if (!currentUser) return [];

    switch (currentUser.roleId) {
      case RoleTypeEnum.ADMIN:
        return allEmployees;

      case RoleTypeEnum.TEAM_LEAD:
        return allEmployees.filter((emp) => emp.managerId === currentUser.id);

      case RoleTypeEnum.EMPLOYEE:
        return allEmployees.filter(
          (emp) =>
            emp.id !== currentUser.id &&
            (emp.id === currentUser.managerId || emp.managerId === currentUser.managerId),
        );

      default:
        return [];
    }
  });
}
