      // Job data
         const jobs = [ {
    title: "IB Security Assistant",
    org: "IB",
    posts: 4987,
    lastDate: "2025-08-17",
    status: "active",
    description: "IB is hiring 4987 Security Assistants. Applications are open for eligible candidates. Detailed notifications are available online.",
    applyLink: "https://mha.gov.in/recruitments",
    details: "job-page/job1.html"
  },
  
  {
    title: "IBPS Clerk 15th",
    org: "IBPS",
    posts: null,
    lastDate: "2025-08-21",
    status: "active",
    description: "The IBPS Clerk 15th exam is conducted by IBPS. Online applications for Clerk positions are open. Apply before the deadline.",
    applyLink: "https://mha.gov.in/recruitments",
    details: "job-page/job1.html"
  },
  {
    title: "UPPSC Assistant Teacher TGT",
    org: "UPPSC",
    posts: null,
    lastDate: "2025-08-28",
    status: "active",
    description: "UPPSC invites applications for Assistant Teacher TGT positions. Recruitment details are available online. Submit applications ",
    applyLink: "https://mha.gov.in/recruitments",
    details: "job-page/job1.html"
  },
  {
    title: "RPSC School Lecturer",
    org: "Rajasthan Public Service Commission",
    posts: 3225,
    lastDate: "2025-09-12",
    status: "active",
    description: "Online applications are invited for the post of School Lecturer. Candidates must have a Master's degree in the relevant subject and B.Ed.",
     applyLink: "https://mha.gov.in/recruitments",
    details: "job-page/job1.html"
  },
  {
    title: "SSC MTS / Havaldar Correction",
    org: "SSC",
    posts: null,
    lastDate: "2025-07-24",
    status: "active",
    description: "SSC has opened the MTS/Havaldar application correction window. Candidates can edit details before the final submission date",
    applyLink: "https://mha.gov.in/recruitments",
    details: "job-page/job1.html"
  },
  {
    title: "Railway RRB Technician",
    org: "Railway",
    posts: null,
    lastDate: "2025-07-28",
    status: "extended",
    description: "Railway RRB Technician recruitment application period has been extended. Technical positions are available nationwide",
   applyLink: "https://mha.gov.in/recruitments",
    details: "job-page/job1.html"
  },
 
  {
    title: "BSF Constable Tradesman",
    org: "BSF",
    posts: null,
    lastDate: "2025-08-24",
    status: "active",
    description: "BSF Constable Tradesman recruitment is active. Various trade positions are available. Check eligibility criteria before applying online.",
   applyLink: "https://mha.gov.in/recruitments",
    details: "job-page/job1.html"
  },
  {
    title: "IB ACIO Grade-II / Executive",
    org: "IB",
    posts: null,
    lastDate: "2025-08-10",
    status: "active",
    description: "IB ACIO Grade-II/Executive positions are open. Intelligence Bureau recruitment requires online applications. Review notifications carefully.",
   applyLink: "https://mha.gov.in/recruitments",
    details: "job-page/job1.html"
  },
  {
    title: "Bihar Police CBSC Driver Constable",
    org: "Bihar Police",
    posts: null,
    lastDate: "2025-08-20",
    status: "active",
    description: "Bihar Police CBSC seeks Driver Constables. Recruitment applications are active. Submit required documents before the deadline.",
     applyLink: "https://mha.gov.in/recruitments",
    details: "job-page/job1.html"
  }
]
        // Function to format date
      function formatDate(dateString) {
    if (!dateString) return "Not specified";
    
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', options);
}
// Function to render job cards
function renderJobs(jobsToRender) {
    const container = document.getElementById('jobsContainer');
    container.innerHTML = '';
    
    if (jobsToRender.length === 0) {
        container.innerHTML = '<div class="no-results">No jobs found matching your criteria</div>';
        return;
    }
    
    jobsToRender.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        
        let statusBadge = '';
        let statusClass = '';
        
        if (job.status === 'active') {
            statusBadge = 'Active';
            statusClass = 'status-open';
        } else if (job.status === 'soon') {
            statusBadge = 'Closing Soon';
            statusClass = 'status-soon';
        } else if (job.status === 'closed') {
            statusBadge = 'Closed';
            statusClass = 'status-closed';
        }
        
        card.innerHTML = `
            <div class="job-header">
                <h3 class="job-title">${job.title}</h3>
                <div class="job-org">${job.org}</div>
                <div class="job-meta">
                    <div class="meta-row">
                        ${job.posts ? `<div class="meta-item"><i class="fas fa-users"></i> ${job.posts} Posts</div>` : ''}
                        <div class="meta-item"><i class="fas fa-map-marker-alt"></i> All India</div>
                    </div>
                    ${job.lastDate ? `<div class="meta-item"><i class="far fa-calendar-alt"></i> Last Date: ${formatDate(job.lastDate)}</div>` : ''}
                </div>
            </div>
            <div class="job-body">
                <p class="job-details">${job.description}</p>
                ${statusBadge ? `<span class="status-badge ${statusClass}">${statusBadge}</span>` : ''}
            </div>
            <div class="job-footer">
                <div class="job-actions">
                    ${job.applyLink ? `
                        <a href="${job.applyLink}" target="_blank" class="apply-btn">
                            <i class="fas fa-external-link-alt"></i> Apply
                        </a>` : ''
                    }
                    ${job.details ? `
                        <a href="${job.details}" target="_blank" class="details-btn">
                            <i class="fas fa-info-circle"></i> Details
                        </a>` : ''
                    }
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}
// Filter jobs based on status
function filterJobs(status) {
    if (status === 'all') {
        return jobs;
    }
    return jobs.filter(job => job.status === status);
}
// Search jobs
function searchJobs(query) {
    if (!query) return jobs;
    
    const lowerQuery = query.toLowerCase();
    return jobs.filter(job => 
        job.title.toLowerCase().includes(lowerQuery) || 
        job.org.toLowerCase().includes(lowerQuery) ||
        (job.description && job.description.toLowerCase().includes(lowerQuery))
    );
}
// Toggle mobile menu
const toggleBtn = document.getElementById('toggleBtn');
const navContainer = document.getElementById('navContainer');
toggleBtn.addEventListener('click', () => {
    navContainer.classList.toggle('active');
    
    if (navContainer.classList.contains('active')) {
        toggleBtn.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
});
// Close menu when clicking on links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navContainer.classList.remove('active');
        toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});
// Event listeners for job page
document.addEventListener('DOMContentLoaded', () => {
    renderJobs(jobs);
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            const filteredJobs = filterJobs(filter);
            renderJobs(filteredJobs);
        });
    });
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim();
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        let results = jobs;
        if (query) {
            results = searchJobs(query);
        }
        if (activeFilter !== 'all') {
            results = results.filter(job => job.status === activeFilter);
        }
        renderJobs(results);
    });
});