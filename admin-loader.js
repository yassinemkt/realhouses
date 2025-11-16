// Load admin properties on main site
function loadAdminProperties() {
  const properties = JSON.parse(localStorage.getItem('properties')) || [];
  const grid = document.querySelector('.grid');
  
  if (!grid || properties.length === 0) {
    console.log('Grid not found or no properties');
    return;
  }

  console.log('Loading admin properties:', properties);

  // Get the current number of cards to set animation delay properly
  const existingCards = grid.querySelectorAll('.card').length;

  // Add admin properties to the grid
  properties.forEach((prop, index) => {
    const card = document.createElement('article');
    card.className = 'card appear';
    card.style.animationDelay = `${(existingCards + index) * 0.12}s`;
    
    const formattedPrice = parseInt(prop.price).toLocaleString('nl-NL');
    
    card.innerHTML = `
      <div class="card-media">
        <img src="${prop.image}" alt="${prop.title}" />
        <span class="badge">${prop.badge}</span>
      </div>
      <div class="card-body">
        <h3>${prop.title}</h3>
        <p class="price">Prijs: €${formattedPrice}</p>
        <p class="desc">${prop.desc}</p>
        <div class="card-actions">
          <a class="btn btn-primary" href="#contact">Plan bezichtiging</a>
          <a class="btn btn-text" href="#">Details</a>
        </div>
      </div>
    `;
    
    grid.appendChild(card);

    // Add mouse tracking for glow effect
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', x + 'px');
      card.style.setProperty('--mouse-y', y + 'px');
    });

    // Re-observe for animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
        }
      });
    }, { threshold: 0.15 });
    
    observer.observe(card);
  });
}

// Load properties when DOM is ready
function initAdminLoader() {
  if (document.querySelector('.grid')) {
    loadAdminProperties();
  } else {
    // Try again if grid is not found yet
    setTimeout(initAdminLoader, 100);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAdminLoader);
} else {
  initAdminLoader();
}

// Listen for changes to localStorage
window.addEventListener('storage', (e) => {
  if (e.key === 'properties') {
    console.log('Properties updated, reloading...');
    location.reload();
  }
});
