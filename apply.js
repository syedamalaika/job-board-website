import jobs from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const jobInfoDisplay = document.getElementById('job-info-display');
    const applyForm = document.getElementById('apply-form');
    const formContent = document.getElementById('apply-form-content');
    const successView = document.getElementById('success-view');

    // 1. Get Job ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const jobId = parseInt(urlParams.get('id'));
    const job = jobs.find(j => j.id === jobId);

    // 2. Display Job Info
    if (job) {
        jobInfoDisplay.textContent = `Applying for: ${job.title} at ${job.company}`;
    } else {
        jobInfoDisplay.textContent = `Applying for: General Application`;
    }

    // 3. Form Validation and Submission
    applyForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Reset errors
        const formGroups = applyForm.querySelectorAll('.form-group');
        formGroups.forEach(group => group.classList.remove('error'));

        let isValid = true;

        // Validate Full Name
        const fullName = document.getElementById('full-name');
        if (fullName.value.trim().length === 0) {
            setError(fullName);
            isValid = false;
        }

        // Validate Email
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
            setError(email);
            isValid = false;
        }

        // Validate Phone
        const phone = document.getElementById('phone');
        if (phone.value.trim().length < 10) {
            setError(phone);
            isValid = false;
        }

        // Validate Resume (file selection)
        const resume = document.getElementById('resume');
        if (resume.files.length === 0) {
            setError(resume);
            isValid = false;
        }

        if (isValid) {
            // Show loading state
            const submitBtn = applyForm.querySelector('.btn-submit');
            submitBtn.classList.add('loading');
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Simulate form submission delay
            setTimeout(() => {
                console.log("Submitting application for Job ID:", jobId);
                console.log("Data:", {
                    name: fullName.value,
                    email: email.value,
                    phone: phone.value,
                    resume: resume.files[0].name
                });

                // Show success message
                formContent.style.display = 'none';
                successView.style.display = 'block';
                window.scrollTo(0, 0);
            }, 1000);
        }
    });

    /**
     * Helper to show error state for a field
     */
    function setError(input) {
        input.parentElement.classList.add('error');
    }
});
