// Mobile Menu Toggle Functionality
const toggleBtn = document.getElementById("toggleBtn");
const navContainer = document.getElementById("navContainer");

toggleBtn.addEventListener("click", () => {
  navContainer.classList.toggle("active");

  // Change icon based on state
  if (navContainer.classList.contains("active")) {
    toggleBtn.innerHTML = '<i class="fas fa-times"></i>';
  } else {
    toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
  }
});

// Close menu when clicking on links
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navContainer.classList.remove("active");
    toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Highlight current page in navigation
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll(".nav-links a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// Admit card data with real details and details links
const admitCards = [
  {
    title: "Bihar BSSC Field Assistant Pre Admit Card 2025",
    org: "Bihar Staff Selection Commission",
    status: "out",
    description:
      "Admit card for BSSC Field Assistant Pre Examination 2025 has been released. Download from the official website.",
    date: "2025-07-10",
    link: "https://bpssc.bihar.gov.in/",
    details: "admit-page/admit1.html",
  },
  {
    title: "Bihar Vidhan Sabha Security Guard Pre Admit Card 2025",
    org: "Bihar Legislative Assembly",
    status: "out",
    description:
      "Admit card for Security Guard position is now available for download.",
    date: "2025-07-12",
    link: "https://bpssc.bihar.gov.in/",
    details: "admit-page/admit1.html",
  },
  {
    title: "UPSC Engineering Services Mains Admit Card 2025",
    org: "Union Public Service Commission",
    status: "out",
    description:
      "Admit card for Engineering Services Mains Examination 2025 has been released on UPSC website.",
    date: "2025-07-15",
    link: "https://bpssc.bihar.gov.in/",
    details: "admit-page/admit1.html",
  },
  {
    title: "Railway RRB NTPC 10+2 Inter Level Exam City Details 2025",
    org: "Railway Recruitment Board",
    status: "out",
    description:
      "Exam city details and admit card for RRB NTPC 10+2 Inter Level positions are now available.",
    date: "2025-07-18",
    link: "https://bpssc.bihar.gov.in/",
    details: "admit-page/admit1.html",
  },
  {
    title: "SSC JHT Exam Date 2025",
    org: "Staff Selection Commission",
    status: "out",
    description:
      "Examination dates for Junior Hindi Translator (JHT) 2025 have been announced on SSC website.",
    date: "2025-07-20",
    link: "https://bpssc.bihar.gov.in/",
    details: "admit-page/admit1.html",
  },
  {
    title: "SSC Stenographer C, D Exam Date 2025",
    org: "Staff Selection Commission",
    status: "out",
    description:
      "SSC has announced the examination dates for Stenographer Grade C and D positions.",
    date: "2025-07-22",
    link: "https://bpssc.bihar.gov.in/",
    details: "admit-page/admit1.html",
  },
  {
    title: "SCI Junior Court Assistant Descriptive Test Admit Card 2025",
    org: "Supreme Court of India",
    status: "out",
    description:
      "Admit card for Junior Court Assistant Descriptive Test is available for download.",
    date: "2025-07-25",
    link: "https://bpssc.bihar.gov.in/",
    details: "admit-page/admit1.html",
  },
  {
    title: "SSC GD Constable Physical Test Date 2025",
    org: "Staff Selection Commission",
    status: "out",
    description:
      "Physical Test dates for SSC GD Constable positions have been announced.",
    date: "2025-07-28",
    link: "https://bpssc.bihar.gov.in/",
    details: "admit-page/admit1.html",
  },
  {
    title: "DSSSB Various Post August – September Exam Schedule 2025",
    org: "Delhi Subordinate Services Selection Board",
    status: "out",
    description:
      "Examination schedule for various posts in August-September 2025 has been released.",
    date: "2025-07-30",
    link: "https://bpssc.bihar.gov.in/",
    details: "admit-page/admit1.html",
  },
];

// Function to format date
function formatDate(dateString) {
  if (!dateString) return "Date not specified";

  const options = { day: "numeric", month: "long", year: "numeric" };
  const date = new Date(dateString);
  return date.toLocaleDateString("en-IN", options);
}

// Function to render admit cards
function renderCards(cardsToRender) {
  const container = document.getElementById("admitCardsContainer");
  container.innerHTML = "";

  if (cardsToRender.length === 0) {
    container.innerHTML =
      '<div class="no-results" style="text-align:center; padding:40px; font-size:1.2rem; background: white; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.05);">No admit cards found matching your criteria</div>';
    return;
  }

  cardsToRender.forEach((card) => {
    const cardElement = document.createElement("div");
    cardElement.className = "admit-card";

    let statusBadge = "";
    let statusClass = "";

    if (card.status === "out") {
      statusBadge = "Available Now";
      statusClass = "status-out";
    } else if (card.status === "pending") {
      statusBadge = "Coming Soon";
      statusClass = "status-pending";
    }

    cardElement.innerHTML = `
                    <div class="card-header">
                        <h3 class="card-title">${card.title}</h3>
                        <div class="card-org">${card.org}</div>
                        <div class="card-meta">
                            <div class="meta-item">
                                <i class="fas fa-calendar-check"></i>
                                Release Date: ${formatDate(card.date)}
                            </div>
                        </div>
                    </div>
                    <div class="card-body">
                        <p class="card-details">${card.description}</p>
                        ${
                          statusBadge
                            ? `<span class="status-badge ${statusClass}">${statusBadge}</span>`
                            : ""
                        }
                    </div>
                    <div class="card-footer">
                        <div class="card-actions">
                            <a href="${
                              card.details
                            }" target="_blank" class="details-btn">
                                <i class="fas fa-info-circle"></i> Details
                            </a>
                            <a href="${
                              card.link
                            }" target="_blank" class="download-btn">
                                <i class="fas fa-external-link-alt"></i> 
                                ${
                                  card.status === "out"
                                    ? "Check"
                                    : "Check Status"
                                }
                            </a>
                        </div>
                    </div>
                `;

    container.appendChild(cardElement);
  });
}

// Filter cards based on status
function filterCards(status) {
  if (status === "all") {
    return admitCards;
  }
  return admitCards.filter((card) => card.status === status);
}

// Search cards
function searchCards(query) {
  if (!query) return admitCards;

  const lowerQuery = query.toLowerCase();
  return admitCards.filter(
    (card) =>
      card.title.toLowerCase().includes(lowerQuery) ||
      card.org.toLowerCase().includes(lowerQuery) ||
      (card.description && card.description.toLowerCase().includes(lowerQuery))
  );
}

// Event listeners for filtering and searching
document.addEventListener("DOMContentLoaded", () => {
  // Initial render
  renderCards(admitCards);

  // Filter buttons
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      button.classList.add("active");

      const filter = button.dataset.filter;
      const filteredCards = filterCards(filter);
      renderCards(filteredCards);
    });
  });

  // Search input
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim();
    const activeFilter =
      document.querySelector(".filter-btn.active").dataset.filter;
    let results = admitCards;

    if (query) {
      results = searchCards(query);
    }

    if (activeFilter !== "all") {
      results = results.filter((card) => card.status === activeFilter);
    }

    renderCards(results);
  });
});
