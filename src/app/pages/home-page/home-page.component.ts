import { Component, computed, inject } from '@angular/core';
import { PermissionDashboard } from '../../components/permission-dashboard/permission-dashboard';
import { AuthService } from '../../services/auth.service';
import { EmployeesService } from '../../services/employees.service';
import { LoginPage } from '../login-page/login-page';
import { LoggedInUserInfo } from '../../components/UI/logged-in-user-info/logged-in-user-info';

@Component({
  selector: 'app-home-page',
  imports: [LoginPage, PermissionDashboard, LoggedInUserInfo],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  private readonly authService = inject(AuthService);
  private readonly employeesService = inject(EmployeesService);
  public currentUser = computed(() => this.authService.currentUser());
  public employeesForLoggedInUser = this.employeesService.employeesForLoggedInUser;

  public logout() {
    this.authService.currentUser.set(null);
  }
}
