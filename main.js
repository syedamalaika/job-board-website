import jobs from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    // Selectors
    const jobListingsContainer = document.getElementById('job-listings');
    const searchInput = document.getElementById('search-input');
    const locationFilter = document.getElementById('location-filter');
    const typeFilter = document.getElementById('type-filter');
    const tabAll = document.getElementById('tab-all');
    const tabSaved = document.getElementById('tab-saved');
    const savedCount = document.getElementById('saved-count');
    const filterBar = document.getElementById('filter-bar');
    const listHeader = document.querySelector('#list-header h2');
    const recentViewSection = document.getElementById('recent-view-section');
    const recentListings = document.getElementById('recent-listings');

    // State
    let currentTab = 'all'; // 'all' or 'saved'
    let savedJobIds = JSON.parse(localStorage.getItem('savedJobs')) || [];
    let recentJobIds = JSON.parse(localStorage.getItem('recentJobs')) || [];

    /**
     * Renders job cards into the container
     */
    function renderJobs(jobList) {
        jobListingsContainer.innerHTML = '';

        if (jobList.length === 0) {
            const message = currentTab === 'all'
                ? "Try adjusting your search or filters to find what you're looking for."
                : "You haven't saved any jobs yet. Start browsing to find your next role!";

            jobListingsContainer.innerHTML = `
                <div class="no-results">
                    <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="margin-bottom: 1rem; color: var(--text-muted);">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 4h.01"></path>
                    </svg>
                    <h3>${currentTab === 'all' ? 'No jobs found' : 'No saved jobs'}</h3>
                    <p>${message}</p>
                </div>
            `;
            return;
        }

        jobList.forEach(job => {
            const isSaved = savedJobIds.includes(job.id);
            const initials = job.company.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

            const jobCard = document.createElement('article');
            jobCard.className = 'job-card';
            jobCard.innerHTML = `
                <button class="btn-save ${isSaved ? 'active' : ''}" data-id="${job.id}" title="${isSaved ? 'Unsave' : 'Save'} Job">
                    <svg width="20" height="20" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
                    </svg>
                </button>
                <div class="job-header">
                    <div class="company-logo">${initials}</div>
                    <span class="job-type">${job.type}</span>
                </div>
                <div>
                    <h3 class="job-title">${job.title}</h3>
                    <div class="company-name">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" style="display:inline; margin-right:4px;">
                            <path d="M4 11a1 1 0 0 1 1-1h1v1a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3z"/>
                            <path d="M9 5H7v1h2V5z"/>
                            <path d="M1 3.5A1.5 1.5 0 0 1 2.5 2h11A1.5 1.5 0 0 1 15 3.5v9a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 1 12.5v-9zM2.5 3a.5.5 0 0 0-.5.5V12a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V3.5a.5.5 0 0 0-.5-.5h-11z"/>
                        </svg>
                        ${job.company}
                    </div>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                        ${job.shortDescription}
                    </p>
                    <div class="job-meta">
                        <span>📍 ${job.location}</span>
                    </div>
                </div>
                <div class="job-footer">
                    <span class="job-salary">${job.salary || 'Competitive'}</span>
                    <a href="job.html?id=${job.id}" class="btn-details">
                        <span>View Details</span>
                        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                        </svg>
                    </a>
                </div>
            `;

            // Bookmark Toggle Logic
            const saveBtn = jobCard.querySelector('.btn-save');
            saveBtn.addEventListener('click', (e) => {
                const id = parseInt(saveBtn.dataset.id);
                toggleSaveJob(id, saveBtn);
                if (currentTab === 'saved') filterJobs(); // Refresh view if in saved tab
            });

            jobListingsContainer.appendChild(jobCard);
        });
    }

    function toggleSaveJob(id, button) {
        if (savedJobIds.includes(id)) {
            savedJobIds = savedJobIds.filter(savedId => savedId !== id);
        } else {
            savedJobIds.push(id);
        }
        localStorage.setItem('savedJobs', JSON.stringify(savedJobIds));
        updateSavedCount();

        // Update UI of the button clicked
        const isActive = savedJobIds.includes(id);
        button.classList.toggle('active', isActive);
        button.innerHTML = `
            <svg width="20" height="20" fill="${isActive ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
            </svg>
        `;
    }

    function updateSavedCount() {
        if (savedJobIds.length > 0) {
            savedCount.textContent = savedJobIds.length;
            savedCount.style.display = 'inline-block';
        } else {
            savedCount.style.display = 'none';
        }
    }

    function filterJobs() {
        let baseJobs = currentTab === 'all' ? jobs : jobs.filter(job => savedJobIds.includes(job.id));

        const searchTerm = searchInput.value.toLowerCase();
        const selectedLocation = locationFilter.value;
        const selectedType = typeFilter.value;

        const filtered = baseJobs.filter(job => {
            const matchesSearch = job.title.toLowerCase().includes(searchTerm) ||
                job.company.toLowerCase().includes(searchTerm);
            const matchesLocation = selectedLocation === 'all' || job.location === selectedLocation;
            const matchesType = selectedType === 'all' || job.type === selectedType;
            return matchesSearch && matchesLocation && matchesType;
        });

        renderJobs(filtered);
    }

    function renderRecentlyViewed() {
        if (recentJobIds.length === 0) {
            recentViewSection.classList.add('view-hidden');
            return;
        }

        recentViewSection.classList.remove('view-hidden');
        recentListings.innerHTML = '';

        // Get job details for recently viewed IDs
        const recentJobs = recentJobIds
            .map(id => jobs.find(j => j.id === id))
            .filter(Boolean)
            .reverse(); // Show newest first

        recentJobs.slice(0, 4).forEach(job => {
            const initials = job.company.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

            const card = document.createElement('a');
            card.href = `job.html?id=${job.id}`;
            card.className = 'recent-card';
            card.innerHTML = `
                <div class="recent-logo">${initials}</div>
                <div class="recent-info">
                    <h4>${job.title}</h4>
                    <p>${job.company} • ${job.location}</p>
                </div>
            `;
            recentListings.appendChild(card);
        });
    }

    // Tab Handlers
    tabAll.addEventListener('click', () => {
        currentTab = 'all';
        tabAll.classList.add('active');
        tabSaved.classList.remove('active');
        filterBar.classList.remove('view-hidden');
        listHeader.textContent = "Featured Job Listings";
        filterJobs();
    });

    tabSaved.addEventListener('click', () => {
        currentTab = 'saved';
        tabSaved.classList.add('active');
        tabAll.classList.remove('active');
        filterBar.classList.add('view-hidden');
        listHeader.textContent = "Your Saved Jobs";
        filterJobs();
    });

    // Filtering Listeners
    searchInput.addEventListener('input', filterJobs);
    locationFilter.addEventListener('change', filterJobs);
    typeFilter.addEventListener('change', filterJobs);

    // Initial Load
    updateSavedCount();
    renderRecentlyViewed();
    filterJobs();
});
