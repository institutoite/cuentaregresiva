// Countdown Timer Function
function updateCountdown() {
    const now = new Date().getTime();
    
    // Santa Cruz: December 9, 2025
    const santaCruzDate = new Date('December 9, 2025 23:59:59').getTime();
    const scDistance = santaCruzDate - now;
    
    // Other departments: December 5, 2025
    const otrosDeptosDate = new Date('December 5, 2025 23:59:59').getTime();
    const odDistance = otrosDeptosDate - now;
    
    // Calculate Santa Cruz countdown
    if (scDistance > 0) {
        const scDays = Math.floor(scDistance / (1000 * 60 * 60 * 24));
        const scHours = Math.floor((scDistance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const scMinutes = Math.floor((scDistance % (1000 * 60 * 60)) / (1000 * 60));
        const scSeconds = Math.floor((scDistance % (1000 * 60)) / 1000);
        
        document.getElementById('sc-days').textContent = String(scDays).padStart(2, '0');
        document.getElementById('sc-hours').textContent = String(scHours).padStart(2, '0');
        document.getElementById('sc-minutes').textContent = String(scMinutes).padStart(2, '0');
        document.getElementById('sc-seconds').textContent = String(scSeconds).padStart(2, '0');
    } else {
        document.getElementById('sc-days').textContent = '00';
        document.getElementById('sc-hours').textContent = '00';
        document.getElementById('sc-minutes').textContent = '00';
        document.getElementById('sc-seconds').textContent = '00';
    }
    
    // Calculate Other Departments countdown
    if (odDistance > 0) {
        const odDays = Math.floor(odDistance / (1000 * 60 * 60 * 24));
        const odHours = Math.floor((odDistance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const odMinutes = Math.floor((odDistance % (1000 * 60 * 60)) / (1000 * 60));
        const odSeconds = Math.floor((odDistance % (1000 * 60)) / 1000);
        
        document.getElementById('od-days').textContent = String(odDays).padStart(2, '0');
        document.getElementById('od-hours').textContent = String(odHours).padStart(2, '0');
        document.getElementById('od-minutes').textContent = String(odMinutes).padStart(2, '0');
        document.getElementById('od-seconds').textContent = String(odSeconds).padStart(2, '0');
    } else {
        document.getElementById('od-days').textContent = '00';
        document.getElementById('od-hours').textContent = '00';
        document.getElementById('od-minutes').textContent = '00';
        document.getElementById('od-seconds').textContent = '00';
    }
}

// Update countdown every second
updateCountdown();
setInterval(updateCountdown, 1000);

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
