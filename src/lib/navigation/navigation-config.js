import { APP_ROUTES } from "../routes";

export const publicNavigationItems = [
  { label: "Home", href: APP_ROUTES.home },
  { label: "Mentors", href: APP_ROUTES.mentors },
  { label: "Categories", href: APP_ROUTES.categories },
  { label: "About", href: APP_ROUTES.about },
  { label: "Contact", href: APP_ROUTES.contact },
];

export const dashboardNavigation = {
  seeker: [
    { label: "Dashboard", href: APP_ROUTES.dashboardHome },
    { label: "Bookings", href: APP_ROUTES.dashboardBookings },
    { label: "Favorites", href: APP_ROUTES.dashboardFavorites },
    { label: "Profile", href: APP_ROUTES.dashboardProfile },
    { label: "Settings", href: APP_ROUTES.dashboardSettings },
  ],
  mentor: [
    { label: "Overview", href: APP_ROUTES.mentorDashboard },
    { label: "My Sessions", href: APP_ROUTES.mentorBookings },
    { label: "Availability", href: APP_ROUTES.mentorAvailability },
    { label: "Earnings & Payouts", href: APP_ROUTES.mentorEarnings },
    { label: "Settings", href: APP_ROUTES.mentorSettings },
  ],
  admin: [
    { label: "Overview", href: APP_ROUTES.admin },
    { label: "Users", href: APP_ROUTES.adminUsers },
    { label: "Mentors", href: APP_ROUTES.adminMentors },
    { label: "Categories", href: APP_ROUTES.adminCategories },
    { label: "Bookings", href: APP_ROUTES.adminBookings },
    { label: "Escrow & Disputes", href: APP_ROUTES.adminEscrow },
    { label: "Reports", href: APP_ROUTES.adminReports },
    { label: "Feedback", href: APP_ROUTES.adminFeedback },
    { label: "Mentor Acquisition", href: APP_ROUTES.adminMentorAcquisition },
    { label: "Settings", href: APP_ROUTES.adminSettings },
  ],
};
