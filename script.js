let showSeconds = true;

// Handle Screen Tap to toggle seconds
document.addEventListener('click', () => {
    showSeconds = !showSeconds;
    updateClock(); // Immediate update for feedback
});

function updateClock() {
    const now = new Date();
    
    // 1. Update Time
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    const timeElement = document.getElementById('time');
    if (showSeconds) {
        timeElement.textContent = `${hours}:${minutes}:${seconds}`;
    } else {
        timeElement.textContent = `${hours}:${minutes}`;
    }

    // 2. Update Date
    const options = { year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' };
    const dateString = now.toLocaleDateString('ja-JP', options).replace(/\//g, '.').toUpperCase();
    document.getElementById('date').textContent = dateString;

    // 3. Dynamic Background Logic
    // Slightly darker colors: Moderate lightness (45-50%), Moderate saturation (50-60%)
    const totalSeconds = (now.getHours() * 3600) + (now.getMinutes() * 60) + now.getSeconds();
    const baseHue = (totalSeconds / 120) % 360; 
    
    const root = document.documentElement;
    root.style.setProperty('--bg-color-1', `hsl(${baseHue}, 60%, 50%)`);
    root.style.setProperty('--bg-color-2', `hsl(${(baseHue + 40) % 360}, 55%, 45%)`);
    root.style.setProperty('--bg-color-3', `hsl(${(baseHue + 80) % 360}, 50%, 40%)`);

    // 4. Update Message
    const messageElement = document.getElementById('message');
    const hour = now.getHours();
    let greeting = "Have a beautiful moment.";
    
    if (hour >= 5 && hour < 12) greeting = "Good Morning. Start fresh.";
    else if (hour >= 12 && hour < 17) greeting = "Good Afternoon. Stay focused.";
    else if (hour >= 17 && hour < 21) greeting = "Good Evening. Relax and unwind.";
    else greeting = "Good Night. Sweet dreams.";
    
    messageElement.textContent = greeting;
}

// Initial call
updateClock();

// Update every second
setInterval(updateClock, 1000);

// Add interactive effect on movement (Optional premium feel)
document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    const clockWrapper = document.getElementById('clock-wrapper');
    const moveX = (x - 0.5) * 20;
    const moveY = (y - 0.5) * 20;
    
    clockWrapper.style.transform = `rotateY(${moveX}deg) rotateX(${-moveY}deg)`;
});
