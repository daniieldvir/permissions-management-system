import { Component, inject } from '@angular/core';
import { EmployeeCard } from '../../components/UI/employee-card/employee-card';
import { ROLE_OPTIONS } from '../../constants/role-option.const';
import { AuthService } from '../../services/auth.service';
import { EmployeesService } from '../../services/employees.service';
import { RoleType } from '../../types/role-type.type';

@Component({
  selector: 'app-login-page',
  imports: [EmployeeCard],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  private readonly authService = inject(AuthService);
  private readonly employeesService = inject(EmployeesService);
  public roles = ROLE_OPTIONS;

  public selectRole(roleId: RoleType) {
    this.authService.loginAsRole(roleId);
  }
}
