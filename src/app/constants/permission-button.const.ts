import { FileChartColumnIncreasing, MonitorCog, Users } from 'lucide-angular';
export const PERMISSION_BUTTONS = [
  {
    label: 'My Team',
    icon: Users,
    roles: ['ROLE_ADMIN', 'ROLE_TEAM_LEAD', 'ROLE_EMPLOYEE'],
  },
  {
    label: 'Reports',
    icon: FileChartColumnIncreasing,
    roles: ['ROLE_ADMIN', 'ROLE_TEAM_LEAD'],
  },

  {
    label: 'Control Panel',
    icon: MonitorCog,
    roles: ['ROLE_ADMIN'],
  },
];
