export const DASHBOARD_NAVIGATION = {
  Candidate: [
    { label: 'Dashboard', path: '/candidate/dashboard', icon: 'LayoutDashboard' },
    { label: 'My Profile', path: '/candidate/profile', icon: 'User' },
    { label: 'My Applications', path: '/candidate/applications', icon: 'FileText' },
    { label: 'Application Tracking', path: '/candidate/tracking', icon: 'Activity' },
    { label: 'Account Security', path: '/account/security', icon: 'ShieldCheck' },
    { label: 'Browse Careers', path: '/careers', icon: 'Briefcase' }
  ],
  HR: [
    { label: 'Dashboard', path: '/hr/dashboard', icon: 'LayoutDashboard' },
    { label: 'Vacancy Management', path: '/hr/vacancies', icon: 'Briefcase' },
    { label: 'Create Vacancy', path: '/hr/vacancies/new', icon: 'PlusCircle' },
    { label: 'Vacancy Approval', path: '/hr/vacancies/approval', icon: 'CheckSquare' },
    { label: 'Applications', path: '/hr/applications', icon: 'Users' },
    { label: 'AI CV Screening', path: '/hr/screening', icon: 'Sparkles' },
    { label: 'Screening Results', path: '/hr/screening-results', icon: 'BarChart3' },
    { label: 'HR Shortlisting', path: '/hr/shortlisting', icon: 'ListChecks' },
    { label: 'Account Security', path: '/account/security', icon: 'ShieldCheck' }
  ]
};

DASHBOARD_NAVIGATION.Admin = [
  ...DASHBOARD_NAVIGATION.HR.slice(0, 2),
  ...DASHBOARD_NAVIGATION.HR.slice(2, -1),
  { label: 'Account Security', path: '/account/security', icon: 'ShieldCheck' }
];
