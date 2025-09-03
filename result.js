      // Mobile menu toggle
        const toggleBtn = document.getElementById('toggleBtn');
        const navContainer = document.getElementById('navContainer');
        
        toggleBtn.addEventListener('click', () => {
            navContainer.classList.toggle('active');
            
            // Change icon based on state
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
        // Result data with links and details links
        const results = [
            {
                title: "NTA AIAPGET Result 2025",
                org: "National Testing Agency",
                date: "2025-07-30",
                status: "out",
                description: "The NTA has officially declared the AIAPGET 2025 examination results for all candidates today.",
                link: "https://www.sarkariexam.com/aiapget-result-2025",
                details: "result-page/result1.html"
            },
            {
                title: "Rajasthan RSMSSB Junior Engineer JEN Result 2025",
                org: "Rajasthan Subordinate and Ministerial Services Selection Board",
                date: "2025-07-30",
                status: "out",
                description: "Rajasthan RSMSSB has published the Junior Engineer JEN recruitment examination final results today.",
                link: "https://rssb.rajasthan.gov.in/results",
              details: "result-page/result1.html"
            },
            {
                title: "UPSC IES / ISS Result 2025",
                org: "Union Public Service Commission",
                date: null,
                status: "out",
                description: "UPSC has announced the final results for the Indian Economic Service and Statistical Service examinations.",
                link: "https://upsc.gov.in/exams-related-info/final-result",
                details: "result-page/result1.html"
            },
            {
                title: "India Post GDS 6th Merit List 2025",
                org: "India Post",
                date: "2025-07-30",
                status: "out",
                description: "India Post has released the sixth merit list for Gramin Dak Sevak recruitment positions across India.",
                link: "https://indiapostgdsonline.gov.in/",
              details: "result-page/result1.html"
            },
            {
                title: "UPSC Geo-Scientist Mains Result 2025 (Name Wise)",
                org: "Union Public Service Commission",
                date: null,
                status: "out",
                description: "The UPSC Geo-Scientist Mains examination results with candidate names are now available on the official website.",
                link: "https://upsc.gov.in/exams-related-info/written-result",
               details: "result-page/result1.html"
            },
            {
                title: "BIS Group A, B, C Post 2024 Final Result",
                org: "Bureau of Indian Standards",
                date: null,
                status: "out",
                description: "Bureau of Indian Standards has declared the final recruitment results for Group A, B, and C positions.",
                link: "https://www.bis.gov.in/",
               details: "result-page/result1.html"
            },
            {
                title: "OFSS Bihar 11th 3rd Merit List 2025-27",
                org: "OFSS Bihar",
                date: null,
                status: "out",
                description: "The third merit list for Bihar 11th class admissions 2025-27 session has been published by OFSS Bihar.",
                link: "https://ofssbihar.in/",
                details: "result-page/result1.html"
            },
            {
                title: "SSC JHT 2024 Final Result",
                org: "Staff Selection Commission",
                date: "2025-07-25",
                status: "out",
                description: "Staff Selection Commission has released the final results for Junior Hindi Translator examination 2024.",
                link: "https://ssc.gov.in",
               details: "result-page/result1.html"
            },
            {
                title: "Indian Army Agniveer CEE Result 2025",
                org: "Indian Army",
                date: "2025-07-26",
                status: "out",
                description: "Indian Army has declared the Agniveer Common Entrance Examination results for various technical trades.",
                link: "https://joinindianarmy.nic.in",
                details: "result-page/result1.html"
            }
        ];
        
        // Function to format date
        function formatDate(dateString) {
            if (!dateString) return 'Not Available';
            const options = { day: 'numeric', month: 'long', year: 'numeric' };
            const date = new Date(dateString);
            return date.toLocaleDateString('en-IN', options);
        }

        // Function to render result cards
        function renderResults(resultsToRender) {
            const container = document.getElementById('resultsContainer');
            
            // Clear previous results
            container.innerHTML = '';
            
            if (resultsToRender.length === 0) {
                container.innerHTML = '<div class="no-results">No results found matching your criteria</div>';
                return;
            }
            
            resultsToRender.forEach(result => {
                const card = document.createElement('div');
                card.className = 'result-card';
                
                let statusBadge = '';
                let statusClass = '';
                
                if (result.status === 'out') {
                    statusBadge = 'Result Declared';
                    statusClass = 'status-out';
                } else if (result.status === 'pending') {
                    statusBadge = 'Pending';
                    statusClass = 'status-pending';
                } else if (result.status === 'update') {
                    statusBadge = 'Updated';
                    statusClass = 'status-update';
                }
                
                card.innerHTML = `
                    <div class="result-header">
                        <h3 class="result-title">${result.title}</h3>
                        <div class="result-org">${result.org}</div>
                        <div class="result-meta">
                            <div class="meta-item"><i class="fas fa-calendar"></i> ${result.status === 'pending' ? 'Expected' : 'Published'}: ${formatDate(result.date)}</div>
                        </div>
                    </div>
                    <div class="result-body">
                        <p class="result-details">${result.description}</p>
                        ${statusBadge ? `<span class="status-badge ${statusClass}">${statusBadge}</span>` : ''}
                    </div>
                    <div class="result-footer">
                        <div class="btn-group">
                            <button class="view-btn" data-link="${result.link || '#'}">
                                <i class="fas fa-eye"></i> Check
                            </button>
                            <button class="details-btn" data-link="${result.details || '#'}">
                                <i class="fas fa-info-circle"></i> Details
                            </button>
                        </div>
                    </div>
                `;
                
                container.appendChild(card);
            });
            
            // Add event listeners to view buttons
            document.querySelectorAll('.view-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const link = this.getAttribute('data-link');
                    if (link && link !== '#') {
                        window.open(link, '_blank');
                    }
                });
            });
            
            // Add event listeners to details buttons
            document.querySelectorAll('.details-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const link = this.getAttribute('data-link');
                    if (link && link !== '#') {
                        window.open(link, '_blank');
                    }
                });
            });
        }
        
        // Filter results based on status
        function filterResults(filter) {
            if (filter === 'all') {
                return results;
            } else if (filter === 'declared') {
                return results.filter(result => result.status === 'out' || result.status === 'update');
            } else if (filter === 'pending') {
                return results.filter(result => result.status === 'pending');
            } 
            return results;
        }
        
        // Search results
        function searchResults(query) {
            if (!query) return results;
            
            const lowerQuery = query.toLowerCase();
            return results.filter(result => 
                result.title.toLowerCase().includes(lowerQuery) || 
                result.org.toLowerCase().includes(lowerQuery) ||
                result.description.toLowerCase().includes(lowerQuery)
            );
        }
        
        // Event listeners
        document.addEventListener('DOMContentLoaded', () => {
            // Initial render
            renderResults(results);
            
            // Filter buttons
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Remove active class from all buttons
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    // Add active class to clicked button
                    button.classList.add('active');
                    
                    const filter = button.dataset.filter;
                    const filteredResults = filterResults(filter);
                    renderResults(filteredResults);
                });
            });
            
            // Search input
            const searchInput = document.getElementById('searchInput');
            searchInput.addEventListener('input', () => {
                const query = searchInput.value.trim();
                const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
                let resultsToShow = results;
                
                if (query) {
                    resultsToShow = searchResults(query);
                }
                
                if (activeFilter !== 'all') {
                    resultsToShow = resultsToShow.filter(result => {
                        if (activeFilter === 'declared') {
                            return result.status === 'out' || result.status === 'update';
                        } else if (activeFilter === 'pending') {
                            return result.status === 'pending';
                        }
                        return true;
                    });
                }
                
                renderResults(resultsToShow);
            });
        });