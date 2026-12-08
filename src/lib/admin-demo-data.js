// Demo data for the admin workspace screens.
// Every admin view reads from here, so a backend can replace these exports later
// without touching the UI components.

export const OVERVIEW_KPIS = {
  registeredUsers: { value: 7, sub: "+2 today" },
  verifiedMentors: { value: 1, sub: "0 waiting for KYC" },
  upcomingSessions: { value: 1, sub: "1 booking in total" },
  pendingRequests: { value: 0, sub: "All clear / Awaiting response" },
  earnings: { value: "$1,240", sub: "+$150 today" },
};

export const OVERVIEW_NOTIFICATIONS = [
  { id: "n1", kind: "signup", title: "Signup approved", detail: "yadniti.73@gmail.com · 2m ago" },
  { id: "n2", kind: "session", title: "Session requested", detail: "yadniti.73@gmail.com · 18m ago" },
  { id: "n3", kind: "session", title: "Session requests closed", detail: "yadniti.73@gmail.com · 1h ago" },
  { id: "n4", kind: "kyc", title: "Mentor KYC submitted", detail: "kabir.mehta@example.com · 3h ago" },
];

// [day, normalised value 0..1] for the 30-day revenue and booking trend.
export const OVERVIEW_TREND = [
  [0, 0.05],
  [4.4, 0.25],
  [7.1, 0.21],
  [11.5, 0.44],
  [14.3, 0.39],
  [20, 0.58],
  [24.3, 0.79],
  [27.5, 0.8],
  [30, 0.97],
];

export const OVERVIEW_AREAS = [
  { id: "a1", area: "Verification Queue", volume: "2 pending verification", status: "2 Pending review", tone: "amber", action: "Review Profile", href: "/admin/mentors/applications?status=SUBMITTED", primary: true },
  { id: "a2", area: "Today's Bookings", volume: "3 bookings", status: "Confirmed", tone: "green", action: "View Details", href: "/admin/bookings" },
  { id: "a3", area: "Disputes / Issues", volume: "0 unresolved", status: "All clear", tone: "green", action: "Manage", href: "/admin/escrow" },
  { id: "a4", area: "Completed Sessions", volume: "12 sessions", status: "Closed", tone: "blue", action: "See Logs", href: "/admin/bookings" },
];

export const USERS = [
  { id: "u1", name: "Aanya Sharma", email: "aanya@example.com", joined: "Nov 12, 2026", joinedDaysAgo: 2, lastActive: "Today", sessions: 3, status: "Active" },
  { id: "u2", name: "Rohan Verma", email: "rohan@example.com", joined: "Nov 10, 2026", joinedDaysAgo: 4, lastActive: "2 days ago", sessions: 0, status: "Active" },
  { id: "u3", name: "Deepak Gupta", email: "deepak@example.com", joined: "Nov 05, 2026", joinedDaysAgo: 9, lastActive: "Oct 31, 2026", sessions: 5, status: "Active" },
  { id: "u4", name: "Sneha Patel", email: "sneha.p@example.com", joined: "Oct 28, 2026", joinedDaysAgo: 17, lastActive: "Never", sessions: 0, status: "Suspended" },
  { id: "u5", name: "Vikram Singh", email: "vikram@example.com", joined: "Oct 22, 2026", joinedDaysAgo: 23, lastActive: "Nov 02, 2026", sessions: 1, status: "Inactive" },
  { id: "u6", name: "Meera Nair", email: "meera@example.com", joined: "Oct 15, 2026", joinedDaysAgo: 30, lastActive: "Nov 11, 2026", sessions: 2, status: "Active" },
  { id: "u7", name: "Arjun Rao", email: "arjun@example.com", joined: "Sep 30, 2026", joinedDaysAgo: 45, lastActive: "Nov 09, 2026", sessions: 4, status: "Active" },
];

export const MENTORS = [
  { id: "m1", name: "Vikas Khanna", email: "vikas.khanna@example.com", domain: "Career Guidance", added: "Nov 10, 2026", rating: 4.9, sessions: 12, status: "Active" },
  { id: "m2", name: "Sanjana Sen", email: "sanjana.sen@example.com", domain: "Web Development", added: "Nov 05, 2026", rating: 4.7, sessions: 8, status: "Active" },
  { id: "m3", name: "Kabir Mehta", email: "kabir.mehta@example.com", domain: "Product Management", added: "Oct 29, 2026", rating: null, sessions: 0, status: "Pending" },
  { id: "m4", name: "Aisha Rahman", email: "aisha.rahman@example.com", domain: "Entrepreneurship", added: "Oct 15, 2026", rating: 4.8, sessions: 15, status: "Active" },
  { id: "m5", name: "Rajesh Patel", email: "rajesh.patel@example.com", domain: "Marketing", added: "Oct 02, 2026", rating: 3.2, sessions: 4, status: "Suspended" },
];

export const CATEGORIES = [
  { id: "c1", name: "Career Guidance", icon: "briefcase", tint: "teal", domain: "Career", tags: "Career coaching, resumes, interview prep, transition", mentors: "Kabir Mehta + 8 others", sessions: 412, status: "Active" },
  { id: "c2", name: "Technology & Coding", icon: "code", tint: "navy", domain: "Tech", tags: "Web dev, DSA, AI/ML, Cloud computing, mobile", mentors: "Vikas Khanna + 14 others", sessions: 312, status: "Active" },
  { id: "c3", name: "Product & Management", icon: "layout", tint: "indigo", domain: "Business", tags: "Product Management, Agile, UX Strategy, Leadership", mentors: "Sanjana Sen + 5 others", sessions: 185, status: "Active" },
  { id: "c4", name: "Entrepreneurship & Business", icon: "rocket", tint: "amber", domain: "Business", tags: "Startup launch, fundraising, marketing, sales", mentors: "Aisha Rahman + 6 others", sessions: 98, status: "Active" },
  { id: "c5", name: "Mental Health & Growth", icon: "heart", tint: "green", domain: "Wellbeing", tags: "Mindfulness, work-life balance, stress management", mentors: "Rajesh Patel + 2 others", sessions: 42, status: "Draft" },
];

export const BOOKINGS = [
  { id: "#GS-9024", seeker: "Rohan Verma", mentor: "Kabir Mehta", domain: "Product Management", when: "Nov 13, 2026, 4:00 PM", amount: 500, status: "Upcoming" },
  { id: "#GS-9023", seeker: "Aanya Sharma", mentor: "Vikas Khanna", domain: "Career Guidance", when: "Nov 13, 2026, 11:30 AM", amount: 750, status: "Ongoing" },
  { id: "#GS-9022", seeker: "Sneha Patel", mentor: "Sanjana Sen", domain: "Web Development", when: "Nov 12, 2026", amount: 600, status: "Completed" },
  { id: "#GS-9021", seeker: "Deepak Gupta", mentor: "Aisha Rahman", domain: "Entrepreneurship", when: "Nov 11, 2026", amount: 500, status: "Awaiting Approval" },
  { id: "#GS-9020", seeker: "Vikram Singh", mentor: "Rajesh Patel", domain: "Mental Health", when: "Nov 10, 2026", amount: 450, status: "Disputed" },
];

export const REPORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const REPORT_GMV = [1.0, 2.6, 2.2, 3.2, 4.3, 2.6, 4.4, 3.4, 4.9, 3.4, 3.7, 5.0];
export const REPORT_REVENUE = REPORT_GMV.map((v) => Number((v * 0.78).toFixed(2)));

export const REPORT_CATEGORY_SHARE = [
  { label: "Career Guidance", value: 42, color: "#14a38b" },
  { label: "Technology & Coding", value: 28, color: "#2563eb" },
  { label: "Product & Mgmt", value: 18, color: "#4a3fb0" },
  { label: "Others", value: 12, color: "#737b88" },
];

export const GENERATED_REPORTS = [
  { id: "r1", name: "Q3 Financial & Revenue Report", range: "Jul 01 - Sep 30, 2026", completed: "Oct 02, 2026", format: "CSV", size: "2.4 MB" },
  { id: "r2", name: "Monthly Active Users & Mentor Growth", range: "Oct 01 - Oct 31, 2026", completed: "Nov 01, 2026", format: "PDF", size: "1.8 MB" },
  { id: "r3", name: "Session Success & Dispute Analysis", range: "YTD 2026", completed: "Nov 05, 2026", format: "CSV", size: "4.1 MB" },
];

export const FEEDBACK = [
  { id: "f1", seeker: "Rohan Verma", mentor: "Kabir Mehta", domain: "Product Management", rating: 5, comment: "Incredibly helpful! Kabir gave me a very clear product roadmap. Highly recommend him.", date: "Nov 13, 2026", status: "Published", reported: false },
  { id: "f2", seeker: "Aanya Sharma", mentor: "Vikas Khanna", domain: "Career Guidance", rating: 5, comment: "Vikas understood my exact issues with interviews and helped me practice.", date: "Nov 12, 2026", status: "Published", reported: false },
  { id: "f3", seeker: "Sneha Patel", mentor: "Sanjana Sen", domain: "Web Development", rating: 4, comment: "Great technical feedback on my code. The session was slightly delayed by 5 mins.", date: "Nov 11, 2026", status: "Published", reported: false },
  { id: "f4", seeker: "Deepak Gupta", mentor: "Aisha Rahman", domain: "Entrepreneurship", rating: 2, comment: "The mentor didn't address my specific SaaS marketing questions.", date: "Nov 09, 2026", status: "Under Review", reported: true },
  { id: "f5", seeker: "Vikram Singh", mentor: "Rajesh Patel", domain: "Mental Health", rating: 5, comment: "Highly patient, practical, and empathetic. Very grounding.", date: "Nov 08, 2026", status: "Published", reported: false },
];

export const ADMIN_ROLES = [
  { id: "ar1", name: "Nitish Kumar", role: "Super Admin", lastActive: "Active now", access: "Full Access" },
  { id: "ar2", name: "Priya Sharma", role: "Admin Operations", lastActive: "2 hours ago", access: "Limit-Access (KYC review only)" },
];

export const DEFAULT_FINANCE = { commission: 15, customCommission: false, payout: "weekly", gst: "include", minPayout: 500 };
export const DEFAULT_SECURITY = { autoVerifyMentors: false, autoVerifySeekers: true, recording: true, twoFactor: true };

export const ESCROW_STATS = { held: 84250, activeBookings: 68, resolved30d: 18, releasedToday: 14500 };

export const DISPUTES = [
  {
    id: "DSP-1024",
    priority: "High",
    seeker: "Nitish Kumar",
    mentor: "Kabir Mehta",
    issue: "Mentor didn't show up / missed session",
    when: "Today, Nov 14, 2026, 11:30 AM",
    sessionLabel: "30-Min session",
    base: 600,
    fee: 30,
    description: "Seeker states he waited for 15 minutes, but the mentor did not log in. Let's see video server records.",
    logs: { seeker: "11:29 AM", mentor: "\"No login detected\"", duration: "0 Mins", status: "Call failed to connect", tone: "red" },
    chat: [
      { who: "Seeker", text: "Hey Kabir, I'm in the room, are you coming?", time: "11:35 AM" },
      { who: "Seeker", text: "I'll wait 5 more mins", time: "11:40 AM" },
    ],
    chatNote: "No response.",
  },
  {
    id: "DSP-1025",
    priority: "Medium",
    seeker: "Rohan Verma",
    mentor: "Sanjana Sen",
    issue: "Severe audio/video technical glitch during session",
    when: "Nov 13, 2026, 3:00 PM",
    sessionLabel: "1-Hr session",
    base: 1200,
    fee: 60,
    description: "Seeker reports repeated audio and video drops that made the session unusable after the first 15 minutes.",
    logs: { seeker: "3:02 PM", mentor: "Joined 3:04 PM", duration: "41 Mins", status: "Poor connection (packet loss)", tone: "amber" },
    chat: [
      { who: "Seeker", text: "Your audio keeps cutting out.", time: "3:20 PM" },
      { who: "Mentor", text: "Sorry, trying to reconnect.", time: "3:22 PM" },
    ],
    chatNote: "Chat ended at 3:22 PM.",
  },
  {
    id: "DSP-1026",
    priority: "Low",
    seeker: "Aanya Sharma",
    mentor: "Deepak Gupta",
    issue: "Session ended 25 mins early",
    when: "Nov 12, 2026, 6:00 PM",
    sessionLabel: "1-Hr session",
    base: 800,
    fee: 40,
    description: "Seeker says the mentor ended the session 25 minutes before the scheduled end time.",
    logs: { seeker: "6:00 PM", mentor: "Joined 6:01 PM", duration: "35 Mins", status: "Ended early by mentor", tone: "amber" },
    chat: [
      { who: "Seeker", text: "We still have 25 minutes left?", time: "6:36 PM" },
      { who: "Mentor", text: "Sorry, I have another call.", time: "6:37 PM" },
    ],
    chatNote: "Chat ended at 6:37 PM.",
  },
];
