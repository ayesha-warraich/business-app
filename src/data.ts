// The shape every application must follow. TypeScript warns us if one doesn't.
export type BusinessApp = {
  id: number
  name: string
  department: string
  owner: string
  annualCost: number // US dollars
  monthlyUsers: number
  lastUpdated: string // YYYY-MM-DD
  description: string
}

// All of this data is made up.
export const apps: BusinessApp[] = [
  { id: 1, name: 'Ledgerly', department: 'Finance', owner: 'Priya Nair', annualCost: 84000, monthlyUsers: 320, lastUpdated: '2026-11-18', description: 'Tracks invoices, payments and month-end accounts.' },
  { id: 2, name: 'PeopleHub', department: 'HR', owner: 'Marcus Reed', annualCost: 62000, monthlyUsers: 1450, lastUpdated: '2026-12-02', description: 'Stores employee records and handles leave requests.' },
  { id: 3, name: 'DealTrail', department: 'Sales', owner: 'Sofia Alvarez', annualCost: 118000, monthlyUsers: 410, lastUpdated: '2026-12-10', description: 'Follows customer deals from first call to signature.' },
  { id: 4, name: 'HelpNest', department: 'Support', owner: 'Tom Becker', annualCost: 47500, monthlyUsers: 275, lastUpdated: '2026-10-27', description: 'Collects customer questions and assigns them to agents.' },
  { id: 5, name: 'StockPilot', department: 'Operations', owner: 'Aisha Khan', annualCost: 73000, monthlyUsers: 190, lastUpdated: '2026-09-14', description: 'Shows stock levels and flags items to reorder.' },
  { id: 6, name: 'Campaignly', department: 'Marketing', owner: 'Leo Martin', annualCost: 36000, monthlyUsers: 85, lastUpdated: '2026-11-05', description: 'Plans and sends email campaigns.' },
  { id: 7, name: 'DocVault', department: 'Legal', owner: 'Hannah Cole', annualCost: 29500, monthlyUsers: 140, lastUpdated: '2026-08-22', description: 'Keeps contracts in one searchable place.' },
  { id: 8, name: 'ShiftBoard Plus', department: 'Operations', owner: 'Daniel Osei', annualCost: 21000, monthlyUsers: 680, lastUpdated: '2026-12-14', description: 'Builds staff rotas and manages shift swaps.' },
  { id: 9, name: 'ExpenseEasy', department: 'Finance', owner: 'Priya Nair', annualCost: 18500, monthlyUsers: 1120, lastUpdated: '2026-11-29', description: 'Lets staff submit receipts and claim expenses.' },
  { id: 10, name: 'TalentPath', department: 'HR', owner: 'Grace Liu', annualCost: 41000, monthlyUsers: 95, lastUpdated: '2026-07-30', description: 'Manages job openings and applicants.' },
  { id: 11, name: 'InsightDeck', department: 'Analytics', owner: 'Omar Haddad', annualCost: 96000, monthlyUsers: 530, lastUpdated: '2026-12-08', description: 'Turns company data into charts and reports.' },
  { id: 12, name: 'SecurePass Hub', department: 'IT', owner: 'Nina Petrova', annualCost: 33000, monthlyUsers: 1620, lastUpdated: '2026-12-16', description: 'Manages staff sign-ins and passwords.' },
  { id: 13, name: 'RoomFinder', department: 'Facilities', owner: 'Ben Carter', annualCost: 8200, monthlyUsers: 890, lastUpdated: '2026-06-11', description: 'Books meeting rooms and desks.' },
  { id: 14, name: 'QuoteCraft', department: 'Sales', owner: 'Sofia Alvarez', annualCost: 27000, monthlyUsers: 160, lastUpdated: '2026-10-03', description: 'Creates price quotes for customers.' },
  { id: 15, name: 'FleetView Pro', department: 'Operations', owner: 'Aisha Khan', annualCost: 54000, monthlyUsers: 70, lastUpdated: '2026-09-28', description: 'Shows vehicle locations and service dates.' },
  { id: 16, name: 'LearnLoop', department: 'HR', owner: 'Grace Liu', annualCost: 24500, monthlyUsers: 1310, lastUpdated: '2026-11-12', description: 'Hosts training courses and tracks completion.' },
  { id: 17, name: 'BrandShelf', department: 'Marketing', owner: 'Leo Martin', annualCost: 12800, monthlyUsers: 115, lastUpdated: '2026-05-19', description: 'Stores approved logos, photos and templates.' },
  { id: 18, name: 'TicketTide', department: 'IT', owner: 'Nina Petrova', annualCost: 39000, monthlyUsers: 740, lastUpdated: '2026-12-05', description: 'Logs IT problems and tracks their fixes.' },
  { id: 19, name: 'PolicyPoint', department: 'Legal', owner: 'Hannah Cole', annualCost: 15600, monthlyUsers: 980, lastUpdated: '2026-08-07', description: 'Publishes company policies and records sign-off.' },
  { id: 20, name: 'BudgetBloom', department: 'Finance', owner: 'Yusuf Demir', annualCost: 45000, monthlyUsers: 60, lastUpdated: '2026-10-20', description: 'Helps teams plan and compare budgets.' },
  { id: 21, name: 'SupplyLink', department: 'Procurement', owner: 'Elena Rossi', annualCost: 68000, monthlyUsers: 125, lastUpdated: '2026-11-23', description: 'Manages suppliers and purchase orders.' },
  { id: 22, name: 'PulseCheck', department: 'HR', owner: 'Marcus Reed', annualCost: 9800, monthlyUsers: 1240, lastUpdated: '2026-09-02', description: 'Runs short staff surveys.' },
  { id: 23, name: 'CodeHarbor', department: 'IT', owner: 'Victor Chen', annualCost: 57000, monthlyUsers: 210, lastUpdated: '2026-12-17', description: 'Stores source code and runs automatic checks.' },
  { id: 24, name: 'EventSpring', department: 'Marketing', owner: 'Maya Singh', annualCost: 16400, monthlyUsers: 45, lastUpdated: '2026-04-25', description: 'Organises events, guests and follow-ups.' },
  { id: 25, name: 'AuditArc', department: 'Finance', owner: 'Yusuf Demir', annualCost: 31000, monthlyUsers: 35, lastUpdated: '2026-07-16', description: 'Gathers evidence for internal audits.' },
  { id: 26, name: 'ChatterBox', department: 'IT', owner: 'Victor Chen', annualCost: 76000, monthlyUsers: 1780, lastUpdated: '2026-12-12', description: 'Company messaging and video calls.' },
  { id: 27, name: 'ReturnRoute', department: 'Support', owner: 'Tom Becker', annualCost: 22300, monthlyUsers: 130, lastUpdated: '2026-08-31', description: 'Processes customer returns and refunds.' },
  { id: 28, name: 'ProjectPebble', department: 'Operations', owner: 'Daniel Osei', annualCost: 34500, monthlyUsers: 620, lastUpdated: '2026-11-26', description: 'Tracks projects, tasks and deadlines.' },
  { id: 29, name: 'VisitorLog', department: 'Facilities', owner: 'Ben Carter', annualCost: 5400, monthlyUsers: 55, lastUpdated: '2026-03-09', description: 'Signs visitors in and prints badges.' },
  { id: 30, name: 'ForecastFox', department: 'Analytics', owner: 'Omar Haddad', annualCost: 89000, monthlyUsers: 75, lastUpdated: '2026-10-15', description: 'Predicts sales and demand from past figures.' },
 { id: 31, name: 'MealMate', department: 'Facilities', owner: 'Ben Carter', annualCost: 14200, monthlyUsers: 460, lastUpdated: '2026-12-01', description: 'Lets staff order lunch from the office kitchen.' }
]
