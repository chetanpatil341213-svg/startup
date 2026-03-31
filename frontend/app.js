/* 
   AgriConnect MVP - Frontend Logic
   Micro-interactions and Mock Dynamic Data
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // Dynamic KPI Updates to simulate real-time data
    const kpiValues = document.querySelectorAll('.kpi-value');
    
    // Animate numbers on load
    kpiValues.forEach(kpi => {
        let text = kpi.innerText;
        // Basic number animation if it contains digits
        if(text.includes('₹') || text.includes('kg') || !isNaN(text)) {
            kpi.style.opacity = 0;
            setTimeout(() => {
                kpi.style.transition = 'opacity 1s ease-in, transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                kpi.style.opacity = 1;
                kpi.style.transform = 'translateY(0)';
            }, 300);
        }
    });

    // Market Price Realtime Flicks
    setInterval(() => {
        const prices = document.querySelectorAll('.price-data h4');
        const randomItem = Math.floor(Math.random() * prices.length);
        const priceEl = prices[randomItem];
        
        // Simulating tiny market fluctuations (larger deltas for INR)
        let text = priceEl.innerText.replace('₹', '').replace('/kg', '').replace(/,/g, '');
        let val = parseFloat(text);
        let change = (Math.random() * 3.0 - 1.5); // -1.50 to +1.50 INR
        let newPrice = (val + change).toFixed(2);
        
        // Flash green or red based on change
        priceEl.style.color = change > 0 ? 'var(--primary)' : 'var(--accent-red)';
        priceEl.innerText = `₹${newPrice}/kg`;
        
        setTimeout(() => {
            priceEl.style.color = 'var(--text-primary)';
        }, 800);
        
    }, 4500);

    // AI Forecast Chart Interaction
    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
        bar.addEventListener('mouseover', (e) => {
            let heightStr = e.target.style.height;
            // Scale and add slight glow
            e.target.style.transform = 'scaleY(1.05) scaleX(1.1)';
            e.target.style.zIndex = 10;
        });

        bar.addEventListener('mouseout', (e) => {
            e.target.style.transform = 'scaleY(1.0) scaleX(1.0)';
            e.target.style.zIndex = 1;
        });
    });

    // Notification Shake
    const notifBtn = document.getElementById('notification-btn');
    setInterval(() => {
        notifBtn.classList.add('shake');
        setTimeout(() => {
            notifBtn.classList.remove('shake');
        }, 500);
    }, 12000);

    // Adding dynamic keyframes for shake
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes shake {
            0% { transform: rotate(0deg); }
            25% { transform: rotate(-15deg); }
            50% { transform: rotate(15deg); }
            75% { transform: rotate(-15deg); }
            100% { transform: rotate(0deg); }
        }
        .shake { animation: shake 0.5s; }
    `;
    document.head.appendChild(style);

    console.log("AgriConnect Frontend Initialized Successfully. 🌱");
});
