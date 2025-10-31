// NASA APOD JSON URL
const apodData = 'https://cdn.jsdelivr.net/gh/GCA-Classroom/apod/data.json';



// DOM references
const getImageBtn = document.getElementById('getImageBtn');
const gallery = document.getElementById('gallery');

// ---------- SPACE FACTS ----------
const facts = [
  "A day on Venus is longer than a year on Venus.",
  "Neutron stars can spin 600 times per second.",
  "Jupiter has 79 known moons, more than any other planet.",
  "Water has been found on the Moon and Mars.",
  "There’s a planet made of diamond twice the size of Earth.",
  "The Sun makes up 99.86% of the mass in our solar system.",
  "Saturn could float in water because it’s mostly gas.",
  "The footprints on the Moon will stay there for millions of years."
];

// Pick a random fact and display
const spaceFact = document.getElementById('spaceFact');
spaceFact.textContent = `🔭 Did You Know? ${facts[Math.floor(Math.random() * facts.length)]}`;

// ---------- FETCH AND RENDER IMAGES ----------
getImageBtn.addEventListener('click', async () => {
  // Show loading message
  gallery.innerHTML = `
    <div class="placeholder">
      <div class="placeholder-icon">🔄</div>
      <p>Loading space photos…</p>
    </div>
  `;

  try {
    const response = await fetch(apodData);
    const data = await response.json();
    gallery.innerHTML = '';

    data.forEach(item => {
      if (item.media_type !== 'image') return;

      const galleryItem = document.createElement('div');
      galleryItem.className = 'gallery-item';
      galleryItem.innerHTML = `
        <img src="${item.url}" alt="${item.title}">
        <p><strong>${item.title}</strong></p>
        <p>${item.date}</p>
      `;

      galleryItem.addEventListener('click', () => {
        modalImg.src = item.url;
        modalTitle.textContent = item.title;
        modalDate.textContent = item.date;
        modalExplanation.textContent = item.explanation;
        modal.style.display = 'flex';
      });

      gallery.appendChild(galleryItem);
    });

  } catch (error) {
    console.error('Error fetching APOD data:', error);
    gallery.innerHTML = `<p style="color:red;">Failed to load images. Try again later.</p>`;
  }
});


// Create modal element
const modal = document.createElement('div');
modal.id = 'imageModal';
modal.style.display = 'none';
modal.style.position = 'fixed';
modal.style.top = '0';
modal.style.left = '0';
modal.style.width = '100%';
modal.style.height = '100%';
modal.style.backgroundColor = 'rgba(0,0,0,0.8)';
modal.style.zIndex = '1000';
modal.style.justifyContent = 'center';
modal.style.alignItems = 'center';
modal.style.padding = '20px';
modal.innerHTML = `
  <div style="position:relative; max-width:900px; width:100%; background:#0b0b0b; border-radius:10px; overflow:hidden;">
    <span id="modalClose" style="position:absolute; top:10px; right:20px; cursor:pointer; font-size:28px; color:#fff;">&times;</span>
    <img id="modalImg" src="" style="width:100%; max-height:80vh; object-fit:contain; display:block;">
    <div style="padding:15px; color:#fff;">
      <h2 id="modalTitle" style="margin-bottom:5px;"></h2>
      <p id="modalDate" style="font-size:14px; color:#ccc; margin-bottom:10px;"></p>
      <p id="modalExplanation" style="font-size:16px; line-height:1.5;"></p>
    </div>
  </div>
`;
document.body.appendChild(modal);

const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDate = document.getElementById('modalDate');
const modalExplanation = document.getElementById('modalExplanation');
const modalClose = document.getElementById('modalClose');

// Close modal function
modalClose.onclick = () => { modal.style.display = 'none'; };
modal.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };

// Fetch and render images
getImageBtn.addEventListener('click', async () => {
  // Show loading message before fetch
  gallery.innerHTML = `
    <div class="placeholder">
      <div class="placeholder-icon">🔄</div>
      <p>Loading space photos…</p>
    </div>
  `;

  try {
    const response = await fetch(apodData);
    const data = await response.json();

    // Clear gallery placeholder
    gallery.innerHTML = '';

    data.forEach(item => {
      if (item.media_type !== 'image') return;

      const galleryItem = document.createElement('div');
      galleryItem.className = 'gallery-item';
      galleryItem.innerHTML = `
        <img src="${item.url}" alt="${item.title}">
        <p><strong>${item.title}</strong></p>
        <p>${item.date}</p>
      `;

      galleryItem.addEventListener('click', () => {
        modalImg.src = item.url;
        modalTitle.textContent = item.title;
        modalDate.textContent = item.date;
        modalExplanation.textContent = item.explanation;
        modal.style.display = 'flex';
      });

      gallery.appendChild(galleryItem);
    });

  } catch (error) {
    console.error('Error fetching APOD data:', error);
    gallery.innerHTML = `<p style="color:red;">Failed to load images. Try again later.</p>`;
  }
});
