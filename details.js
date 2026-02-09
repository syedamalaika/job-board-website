import jobs from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const detailsContainer = document.getElementById('job-details-root');

    // 1. Extract the ID from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const jobId = parseInt(urlParams.get('id'));

    // 2. Find the matching job
    const job = jobs.find(j => j.id === jobId);

    // 3. Render the details or show error
    if (!job) {
        detailsContainer.innerHTML = `
            <div style="text-align: center; padding: 4rem 0;">
                <h2>Job Not Found</h2>
                <p>The job you are looking for doesn't exist or has been removed.</p>
                <a href="index.html" class="btn-apply-now" style="width: auto; display: inline-block;">Back to Listings</a>
            </div>
        `;
        return;
    }

    // 4. Track Recently Viewed
    trackRecentlyViewed(job.id);

    // Update Page Title
    document.title = `${job.title} at ${job.company} | JobFinder`;

    // Local Storage State for Save Button
    let savedJobIds = JSON.parse(localStorage.getItem('savedJobs')) || [];
    let isSaved = savedJobIds.includes(job.id);

    // Render Job Details
    detailsContainer.innerHTML = `
        <a href="index.html" class="back-link">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Back to job listings
        </a>

        <div class="details-header">
            <div class="details-title">
                <h1>${job.title}</h1>
                <div class="details-meta">
                    <span>🏢 ${job.company}</span>
                    <span>📍 ${job.location}</span>
                </div>
            </div>
            <button class="btn-save ${isSaved ? 'active' : ''}" id="details-save-btn" 
                    style="position:relative; top:0; right:0;" 
                    title="${isSaved ? 'Unsave' : 'Save'} Job">
                <svg width="24" height="24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
                </svg>
            </button>
        </div>

        <div class="details-content">
            <h3>Role Overview</h3>
            <p>${job.fullDescription}</p>
        </div>

        <div class="details-sidebar">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="sidebar-item">
                    <span class="sidebar-label">Salary Range</span>
                    <span class="sidebar-value">${job.salary}</span>
                </div>
                <div class="sidebar-item">
                    <span class="sidebar-label">Job Type</span>
                    <span class="sidebar-value">${job.type}</span>
                </div>
                <div class="sidebar-item">
                    <span class="sidebar-label">Location</span>
                    <span class="sidebar-value">${job.location}</span>
                </div>
                <div class="sidebar-item">
                    <span class="sidebar-label">Posted</span>
                    <span class="sidebar-value">Just now</span>
                </div>
            </div>
        </div>

        <a href="apply.html?id=${job.id}" class="btn-apply-now" id="apply-btn">Apply for this position</a>
    `;

    // Handle Save Button Click
    const saveBtn = document.getElementById('details-save-btn');
    saveBtn.addEventListener('click', () => {
        if (savedJobIds.includes(job.id)) {
            savedJobIds = savedJobIds.filter(id => id !== job.id);
            isSaved = false;
        } else {
            savedJobIds.push(job.id);
            isSaved = true;
        }
        localStorage.setItem('savedJobs', JSON.stringify(savedJobIds));

        // Update UI
        saveBtn.classList.toggle('active', isSaved);
        saveBtn.innerHTML = `
            <svg width="24" height="24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
            </svg>
        `;
    });

    // Handle Apply Button Feedback
    const applyBtn = document.getElementById('apply-btn');
    applyBtn.addEventListener('click', (e) => {
        applyBtn.classList.add('loading');
        applyBtn.textContent = 'Preparing application...';
        // Note: navigation happens naturally via <a> link, 
        // this is just for a split-second feedback before page change.
    });

    /**
     * Stores the last 4 jobs viewed in LocalStorage
     */
    function trackRecentlyViewed(id) {
        let recent = JSON.parse(localStorage.getItem('recentJobs')) || [];
        // Remove if exists to avoid duplicates
        recent = recent.filter(recentId => recentId !== id);
        // Add to end
        recent.push(id);
        // Keep max 4
        if (recent.length > 4) recent.shift();

        localStorage.setItem('recentJobs', JSON.stringify(recent));
    }
});
