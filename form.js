// form.js
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.form-container form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            whyJoinUs: document.getElementById('why_join_us').value,
            pastExperience: document.getElementById('past_experience').value,
            achievements: document.getElementById('your_achievements').value,
            club: document.getElementById('club').value,
            submissionDate: new Date().toLocaleString()
        };
        
        // Get existing submissions or initialize empty array
        let submissions = JSON.parse(localStorage.getItem('clubSubmissions')) || [];
        
        // Add new submission
        submissions.push(formData);
        
        // Save to localStorage
        localStorage.setItem('clubSubmissions', JSON.stringify(submissions));
        
        // Redirect to submissions page
        window.location.href = 'submissions.html';
    });
});