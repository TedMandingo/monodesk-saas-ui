// Mock data
const projects = [
  { id: 1, name: 'Brand Refresh - Acme Co', client: 'Acme Co', status: 'active', due: '18 Nov 2026', budget: '$8,500', progress: 72, avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: 2, name: 'Website Redesign', client: 'Bloom Studio', status: 'review', due: '22 Nov 2026', budget: '$12,000', progress: 90, avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 3, name: 'Motion Campaign', client: 'Nexus Films', status: 'pending', due: '28 Nov 2026', budget: '$6,200', progress: 35, avatar: 'https://i.pravatar.cc/150?img=3' },
  { id: 4, name: 'Packaging Design', client: 'Pure Foods', status: 'active', due: '02 Dec 2026', budget: '$4,800', progress: 55, avatar: 'https://i.pravatar.cc/150?img=9' },
  { id: 5, name: 'Social Media Kit', client: 'Echo App', status: 'done', due: '10 Nov 2026', budget: '$2,400', progress: 100, avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 6, name: 'Illustration Series', client: 'Wild Books', status: 'late', due: '08 Nov 2026', budget: '$3,600', progress: 45, avatar: 'https://i.pravatar.cc/150?img=8' },
];

const clients = [
  { id: 1, name: 'Acme Co', contact: 'Sarah Jenkins', email: 'sarah@acme.co', projects: 3, value: '$18,200', avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: 2, name: 'Bloom Studio', contact: 'Marcus Chen', email: 'marcus@bloom.studio', projects: 2, value: '$15,400', avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 3, name: 'Nexus Films', contact: 'Elena Rivera', email: 'elena@nexusfilms.com', projects: 1, value: '$6,200', avatar: 'https://i.pravatar.cc/150?img=3' },
  { id: 4, name: 'Pure Foods', contact: 'David Park', email: 'david@purefoods.com', projects: 2, value: '$9,100', avatar: 'https://i.pravatar.cc/150?img=9' },
  { id: 5, name: 'Echo App', contact: 'Lisa Wong', email: 'lisa@echo.app', projects: 4, value: '$22,500', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 6, name: 'Wild Books', contact: 'Tom Hardy', email: 'tom@wildbooks.com', projects: 1, value: '$3,600', avatar: 'https://i.pravatar.cc/150?img=8' },
];

const proposals = [
  { id: 1, name: 'Q4 Brand Campaign', client: 'Acme Co', status: 'sent', sent: '10 Nov 2026', value: '$8,500' },
  { id: 2, name: 'E-commerce Website', client: 'Bloom Studio', status: 'accepted', sent: '05 Nov 2026', value: '$12,000' },
  { id: 3, name: 'Product Photography', client: 'Pure Foods', status: 'draft', sent: '-', value: '$3,200' },
  { id: 4, name: 'App Launch Video', client: 'Echo App', status: 'sent', sent: '08 Nov 2026', value: '$6,800' },
  { id: 5, name: 'Annual Report Design', client: 'Nexus Films', status: 'rejected', sent: '01 Nov 2026', value: '$4,500' },
];

const invoices = [
  { id: 'INV-2026-014', client: 'Acme Co', status: 'paid', due: '15 Nov 2026', amount: '$4,250' },
  { id: 'INV-2026-015', client: 'Bloom Studio', status: 'pending', due: '20 Nov 2026', amount: '$6,000' },
  { id: 'INV-2026-016', client: 'Echo App', status: 'overdue', due: '05 Nov 2026', amount: '$2,400' },
  { id: 'INV-2026-017', client: 'Nexus Films', status: 'pending', due: '25 Nov 2026', amount: '$3,100' },
  { id: 'INV-2026-018', client: 'Pure Foods', status: 'paid', due: '10 Nov 2026', amount: '$2,400' },
];

const timeEntries = [
  { project: 'Brand Refresh - Acme Co', task: 'Logo Concepts', date: '13 Nov 2026', duration: '2h 30m', billable: true },
  { project: 'Website Redesign', task: 'Wireframes', date: '13 Nov 2026', duration: '1h 45m', billable: true },
  { project: 'Motion Campaign', task: 'Storyboarding', date: '12 Nov 2026', duration: '3h 15m', billable: true },
  { project: 'Social Media Kit', task: 'Asset Export', date: '12 Nov 2026', duration: '45m', billable: false },
  { project: 'Packaging Design', task: 'Client Call', date: '11 Nov 2026', duration: '1h 00m', billable: true },
];

const schedule = [
  { id: 1, title: 'Brand Review', client: 'Acme Co', type: 'Meeting', sub: 'Creative Direction', date: '14 Nov 2026', time: '10:00 AM', avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: 2, title: 'Website Handoff', client: 'Bloom Studio', type: 'Deadline', sub: 'Development Ready', date: '15 Nov 2026', time: '02:00 PM', avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 3, title: 'Campaign Kickoff', client: 'Nexus Films', type: 'Meeting', sub: 'Pre-Production', date: '16 Nov 2026', time: '11:30 AM', avatar: 'https://i.pravatar.cc/150?img=3' },
  { id: 4, title: 'Invoice Follow-up', client: 'Echo App', type: 'Task', sub: 'Accounts', date: '17 Nov 2026', time: '09:00 AM', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 5, title: 'Packaging Feedback', client: 'Pure Foods', type: 'Meeting', sub: 'Revision Round 2', date: '18 Nov 2026', time: '03:00 PM', avatar: 'https://i.pravatar.cc/150?img=9' },
  { id: 6, title: 'Proposal Call', client: 'Wild Books', type: 'Meeting', sub: 'New Project', date: '19 Nov 2026', time: '01:00 PM', avatar: 'https://i.pravatar.cc/150?img=8' },
];

const statusClasses = {
  active: 'status-active',
  pending: 'status-pending',
  review: 'status-review',
  done: 'status-done',
  late: 'status-late',
  sent: 'status-review',
  accepted: 'status-done',
  draft: 'status-pending',
  rejected: 'status-late',
  paid: 'status-done',
  overdue: 'status-late',
};

const statusLabels = {
  active: 'Active',
  pending: 'Pending',
  review: 'In Review',
  done: 'Completed',
  late: 'Late',
  sent: 'Sent',
  accepted: 'Accepted',
  draft: 'Draft',
  rejected: 'Declined',
  paid: 'Paid',
  overdue: 'Overdue',
};

// Navigation
function navigateTo(viewId) {
  document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.sidebar-link').forEach(el => el.classList.remove('active'));
  
  const target = document.getElementById(viewId);
  if (target) target.classList.add('active');
  
  const link = document.querySelector(`.sidebar-link[data-view="${viewId}"]`);
  if (link) link.classList.add('active');
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Toast
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  toastMessage.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// Render helpers
function renderActiveProjects() {
  const container = document.getElementById('active-projects-grid');
  if (!container) return;
  
  const active = projects.filter(p => p.status === 'active' || p.status === 'review').slice(0, 3);
  container.innerHTML = active.map(p => `
    <div class="project-card" onclick="navigateTo('projects')">
      <div class="project-header">
        <div>
          <div class="project-title">${p.name}</div>
          <div class="project-client">${p.client}</div>
        </div>
        <span class="status-badge ${statusClasses[p.status]}">${statusLabels[p.status]}</span>
      </div>
      <div class="project-meta">
        <div class="meta-chip">
          <div class="meta-chip-label">Due</div>
          <div class="meta-chip-value">${p.due}</div>
        </div>
        <div class="meta-chip">
          <div class="meta-chip-label">Budget</div>
          <div class="meta-chip-value">${p.budget}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderDashboardSchedule() {
  const container = document.getElementById('dashboard-schedule');
  if (!container) return;
  
  container.innerHTML = schedule.slice(0, 2).map(s => `
    <div class="schedule-card">
      <div class="schedule-card-header">
        <img src="${s.avatar}" alt="${s.client}" class="schedule-avatar">
        <div class="schedule-info">
          <h4>${s.title}</h4>
          <p>${s.client}</p>
        </div>
      </div>
      <div class="schedule-type">
        <div class="schedule-type-title">${s.type}</div>
        <div class="schedule-type-sub">${s.sub}</div>
      </div>
      <div class="schedule-meta">
        <div class="schedule-meta-item">
          <div class="schedule-meta-label">Date</div>
          <div class="schedule-meta-value">${s.date}</div>
        </div>
        <div class="schedule-meta-item">
          <div class="schedule-meta-label">Time</div>
          <div class="schedule-meta-value">${s.time}</div>
        </div>
      </div>
      <div class="schedule-actions">
        <button onclick="showToast('Join meeting')">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        </button>
        <button onclick="showToast('Open details')">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
        </button>
        <button onclick="showToast('Rescheduled')">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
        </button>
      </div>
    </div>
  `).join('');
}

function renderProjectsTable() {
  const tbody = document.getElementById('projects-table');
  if (!tbody) return;
  
  tbody.innerHTML = projects.map(p => `
    <tr>
      <td>
        <div class="cell-name">
          <img src="${p.avatar}" alt="" class="table-avatar">
          ${p.name}
        </div>
      </td>
      <td>${p.client}</td>
      <td><span class="status-badge ${statusClasses[p.status]}">${statusLabels[p.status]}</span></td>
      <td>${p.due}</td>
      <td style="font-weight:600;">${p.budget}</td>
    </tr>
  `).join('');
}

function renderClientsGrid() {
  const container = document.getElementById('clients-grid');
  if (!container) return;
  
  container.innerHTML = clients.map(c => `
    <div class="project-card">
      <div class="schedule-card-header">
        <img src="${c.avatar}" alt="${c.name}" class="schedule-avatar">
        <div class="schedule-info">
          <h4>${c.name}</h4>
          <p>${c.contact}</p>
        </div>
      </div>
      <div class="project-meta">
        <div class="meta-chip">
          <div class="meta-chip-label">Projects</div>
          <div class="meta-chip-value">${c.projects}</div>
        </div>
        <div class="meta-chip">
          <div class="meta-chip-label">Value</div>
          <div class="meta-chip-value">${c.value}</div>
        </div>
      </div>
      <div style="margin-top:14px; font-size:13px; color:var(--text-secondary);">
        ${c.email}
      </div>
    </div>
  `).join('');
}

function renderProposalsTable() {
  const tbody = document.getElementById('proposals-table');
  if (!tbody) return;
  
  tbody.innerHTML = proposals.map(p => `
    <tr>
      <td style="font-weight:500;">${p.name}</td>
      <td>${p.client}</td>
      <td><span class="status-badge ${statusClasses[p.status]}">${statusLabels[p.status]}</span></td>
      <td>${p.sent}</td>
      <td style="font-weight:600;">${p.value}</td>
    </tr>
  `).join('');
}

function renderInvoicesTable() {
  const tbody = document.getElementById('invoices-table');
  if (!tbody) return;
  
  tbody.innerHTML = invoices.map(i => `
    <tr>
      <td style="font-weight:500;">${i.id}</td>
      <td>${i.client}</td>
      <td><span class="status-badge ${statusClasses[i.status]}">${statusLabels[i.status]}</span></td>
      <td>${i.due}</td>
      <td style="font-weight:600;">${i.amount}</td>
    </tr>
  `).join('');
}

function renderTimeTable() {
  const tbody = document.getElementById('time-table');
  if (!tbody) return;
  
  tbody.innerHTML = timeEntries.map(t => `
    <tr>
      <td style="font-weight:500;">${t.project}</td>
      <td>${t.task}</td>
      <td>${t.date}</td>
      <td style="font-weight:600;">${t.duration}</td>
      <td><span class="status-badge ${t.billable ? 'status-active' : 'status-pending'}">${t.billable ? 'Billable' : 'Non-billable'}</span></td>
    </tr>
  `).join('');
}

function renderSchedule() {
  const container = document.getElementById('schedule-list');
  if (!container) return;
  
  container.innerHTML = schedule.map(s => `
    <div class="schedule-card">
      <div class="schedule-card-header">
        <img src="${s.avatar}" alt="${s.client}" class="schedule-avatar">
        <div class="schedule-info">
          <h4>${s.title}</h4>
          <p>${s.client}</p>
        </div>
      </div>
      <div class="schedule-type">
        <div class="schedule-type-title">${s.type}</div>
        <div class="schedule-type-sub">${s.sub}</div>
      </div>
      <div class="schedule-meta">
        <div class="schedule-meta-item">
          <div class="schedule-meta-label">Date</div>
          <div class="schedule-meta-value">${s.date}</div>
        </div>
        <div class="schedule-meta-item">
          <div class="schedule-meta-label">Time</div>
          <div class="schedule-meta-value">${s.time}</div>
        </div>
      </div>
      <div class="schedule-actions">
        <button onclick="showToast('Join meeting')">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        </button>
        <button onclick="showToast('Open details')">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
        </button>
        <button onclick="showToast('Rescheduled')">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
        </button>
      </div>
    </div>
  `).join('');
}

function openMobileMenu() {
  document.querySelector('.sidebar').classList.add('show');
  document.getElementById('mobile-overlay').classList.add('show');
}

function closeMobileMenu() {
  document.querySelector('.sidebar').classList.remove('show');
  document.getElementById('mobile-overlay').classList.remove('show');
}

// Initialize
function init() {
  // Sidebar navigation
  document.querySelectorAll('.sidebar-link[data-view]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.dataset.view);
      closeMobileMenu();
    });
  });

  // Tab switching (visual only)
  document.querySelectorAll('.tabs').forEach(tabs => {
    tabs.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });
  });

  // Render all data
  renderActiveProjects();
  renderDashboardSchedule();
  renderProjectsTable();
  renderClientsGrid();
  renderProposalsTable();
  renderInvoicesTable();
  renderTimeTable();
  renderSchedule();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
