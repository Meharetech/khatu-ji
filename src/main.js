import './style.css'

document.querySelector('#app').innerHTML = `
  <header id="header">
    <div class="top-bar">
      <div>📍 Serving Khatu & Salasar Dhams</div>
      <div class="ticker">
        <span class="ticker-text">जय श्री श्याम • हारे का सहारा बाबा श्याम हमारा • जय श्री सालासर बालाजी • संकट मोचन हनुमानाष्टक • जय श्री श्याम •</span>
      </div>
      <div>📞 Helpline: +91 9414990607</div>
    </div>
    <div class="header-inner">
      <nav class="nav-container">
        <div class="logo">ॐ <span>SHREE BALAJI</span></div>
        
        <button class="mobile-menu-btn" id="mobile-toggle">☰</button>

        <ul class="nav-links" id="nav-menu">
          <li><a href="#home">HOME</a></li>
          
          <li class="dropdown">
            <a href="#" class="dropdown-toggle">TEMPLES</a>
            <ul class="dropdown-menu">
              <li><a href="#about-khatu">Khatu Shyam Ji</a></li>
              <li><a href="#about-salasar">Salasar Balaji</a></li>
              <li><a href="#timings">Aarti Timings</a></li>
              <li><a href="#history">Temple History</a></li>
              <li><a href="#mandir-view">Mandir Live View</a></li>
            </ul>
          </li>

          <li class="dropdown">
            <a href="#" class="dropdown-toggle">SEVA</a>
            <ul class="dropdown-menu">
              <li><a href="#prasad">Ladoo Sawamani</a></li>
              <li><a href="#prasad">Churma Sawamani</a></li>
              <li><a href="#special-bhog">56 Bhog Seva</a></li>
              <li><a href="#bhajan">Bhajan Sandhya</a></li>
              <li><a href="#bhandara">Special Bhandara</a></li>
            </ul>
          </li>

          <li class="dropdown">
            <a href="#" class="dropdown-toggle">YATRA</a>
            <ul class="dropdown-menu">
              <li><a href="#ekadashi">Ekadashi Yatra</a></li>
              <li><a href="#nishan">Nishan Yatra</a></li>
              <li><a href="#rath-yatra">Rath Yatra</a></li>
              <li><a href="#group-booking">Group Darshan</a></li>
            </ul>
          </li>

          <li class="dropdown">
            <a href="#" class="dropdown-toggle">PRASAD BOX</a>
            <ul class="dropdown-menu">
              <li><a href="#online-prasad">Online Booking</a></li>
              <li><a href="#delivery-status">Track Delivery</a></li>
              <li><a href="#bulk-order">Bulk Orders</a></li>
              <li><a href="#gift-pack">Divine Gift Packs</a></li>
            </ul>
          </li>

          <li class="dropdown">
            <a href="#" class="dropdown-toggle">SUPPORT</a>
            <ul class="dropdown-menu">
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#faq">General FAQs</a></li>
              <li><a href="#stay">Dharmshala Stay</a></li>
              <li><a href="#how-to-reach">How to Reach</a></li>
            </ul>
          </li>

          <li><a href="#testimonials">REVIEWS</a></li>
          <li><a href="#booking" class="btn-book">BOOK NOW</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <!-- Hero Section -->
  <section id="home" class="hero" style="background-image: url('/hero.png')">
    <div class="mandala-overlay"></div>
    
    <div class="hero-wrapper">
        <div class="hero-3d-scene">
            <div class="glow-aura"></div>
            <img src="/khatu_3d.png" alt="Khatu Shyam 3D" class="khatu-3d-avatar" id="avatar-3d">
        </div>

        <div class="hero-content">
          <h1 class="hindi">सालासर बालाजी एवं<br/><span class="accent-text">खाटू श्याम</span></h1>
          <p>Premium Sawamani Prasad & Divine Seva Booking for the Realest Human Balaji.</p>
          <div class="hero-actions">
            <a href="#prasad" class="btn-book" style="padding: 1rem 2.5rem; font-size: 1.2rem; display: inline-block;">EXPLORE SEVA OFFERINGS</a>
          </div>
        </div>
    </div>
  </section>

  <!-- Moving Spiritual Marquee -->
  <div class="spiritual-marquee">
    <div class="marquee-content">
      <div class="marquee-item"><i>🚩</i> <span>हारे का सहारा बाबा श्याम हमारा</span></div>
      <div class="marquee-item"><i>🌸</i> <span>जय श्री श्याम दीवानी</span></div>
      <div class="marquee-item"><i>🚩</i> <span>शीश का दानी बाबा श्याम</span></div>
      <div class="marquee-item"><i>🌸</i> <span>खाटू वाले श्याम बिहारी</span></div>
      <div class="marquee-item"><i>🚩</i> <span>कलियुग के अवतारी बाबा श्याम</span></div>
      <div class="marquee-item"><i>🌸</i> <span>श्याम बाबा की असीम कृपा</span></div>
      <!-- Duplicate for infinite loop -->
      <div class="marquee-item"><i>🚩</i> <span>हारे का सहारा बाबा श्याम हमारा</span></div>
      <div class="marquee-item"><i>🌸</i> <span>जय श्री श्याम दीवानी</span></div>
      <div class="marquee-item"><i>🚩</i> <span>शीश का दानी बाबा श्याम</span></div>
      <div class="marquee-item"><i>🌸</i> <span>खाटू वाले श्याम बिहारी</span></div>
      <div class="marquee-item"><i>🚩</i> <span>कलियुग के अवतारी बाबा श्याम</span></div>
      <div class="marquee-item"><i>🌸</i> <span>श्याम बाबा की असीम कृपा</span></div>
    </div>
  </div>

  <!-- Spiritual Ticker Section -->
  <section class="section-padding" style="background: white; text-align: center;">
    <div class="ornate-title">
        <h2 class="gradient-text">Divine Services</h2>
        <p>Choose from our specialized spiritual offerings at Khatu & Salasar</p>
    </div>
    
    <div class="features-grid">
      <div class="feature-box">
        <span class="feature-icon">✨</span>
        <h3>PURE DESI GHEE</h3>
        <p>Prepared using 100% pure cow ghee for divine taste.</p>
      </div>
      <div class="feature-box">
        <span class="feature-icon">🙏</span>
        <h3>DIRECT BHANDARA</h3>
        <p>Offering prasad directly at the temple on your behalf.</p>
      </div>
      <div class="feature-box">
        <span class="feature-icon">📦</span>
        <h3>PAN INDIA DELIVERY</h3>
        <p>Safe and fast delivery of blessed prasad to your doorstep.</p>
      </div>
      <div class="feature-box">
        <span class="feature-icon">💬</span>
        <h3>LIVE UPDATES</h3>
        <p>Get photo/video proof of your seva offering.</p>
      </div>
    </div>
  </section>

  <!-- About Khatu Section -->
  <section id="about-khatu" class="section-padding">
    <div class="about-section">
      <div class="about-img-container">
        <img src="/khatu.png" alt="Khatu Shyam Temple" class="about-img">
        <div class="floating-badge">Haree Ka Sahara</div>
      </div>
      <div class="about-text">
        <h2 class="gradient-text">SHREE KHATU SHYAM JI</h2>
        <p>Experience the divine grace of Baba Shyam, the Barbarika of Mahabharata. We facilitate Sawamani, Bhog, and Nishan Yatra sevas according to traditional norms.</p>
        <div style="display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 1rem;">
            <div class="prayer-card" style="flex: 1 1 45%; padding: 1rem;">
                <h4>Mangala Aarti</h4>
                <p>04:30 AM</p>
            </div>
            <div class="prayer-card" style="flex: 1 1 45%; padding: 1rem;">
                <h4>Shringar Aarti</h4>
                <p>08:00 AM</p>
            </div>
        </div>
        <button class="btn-book" style="margin-top: 1.5rem;">BOOK BABA SHYAM SEVA</button>
      </div>
    </div>
  </section>

  <!-- Prasad Selection -->
  <section id="prasad" class="section-padding" style="background: #fff8f0;">
    <div class="section-title ornate-title">
      <h2 class="gradient-text">Divine Sawamani Prasad</h2>
      <p>Authentic, pure, and blessed offerings for your spiritual journey.</p>
    </div>

    <div class="product-grid">
      <div class="product-card">
        <img src="/prasad.png" alt="Boondi Ladoo" class="product-img">
        <div class="product-info">
          <h3>SUDH DESI GHEE LADOO</h3>
          <p class="product-price">₹ 21,000 / Sawamani</p>
          <p>Traditional Boondi Ladoo prepared with pure cow ghee and premium saffron.</p>
          <button class="btn-book" style="margin-top: 1rem; width: 100%;">BOOK SAWAMANI</button>
        </div>
      </div>

      <div class="product-card">
        <img src="/churma.png" alt="Churma Prasad" class="product-img">
        <div class="product-info">
          <h3>RAJASTHANI CHURMA</h3>
          <p class="product-price">₹ 25,000 / Sawamani</p>
          <p>Special Rajasthani Churma with dry fruits, hand-crafted for the divine.</p>
          <button class="btn-book" style="margin-top: 1rem; width: 100%;">BOOK SAWAMANI</button>
        </div>
      </div>

      <div class="product-card">
        <img src="/motichoor.png" alt="Special Prasad" class="product-img">
        <div class="product-info">
          <h3>MOTICHOOR LADOO</h3>
          <p class="product-price">₹ 31,000 / Sawamani</p>
          <p>A premium mix of 5 types of dry fruits, saffron, and fine motichoor.</p>
          <button class="btn-book" style="margin-top: 1rem; width: 100%;">BOOK SAWAMANI</button>
        </div>
      </div>
    </div>
  </section>

  <!-- About Salasar Section -->
  <section id="about-salasar" class="section-padding">
    <div class="about-section" style="grid-template-columns: 1.2fr 1fr;">
      <div class="about-text">
        <h2 class="gradient-text">SALASAR BALAJI DHAM</h2>
        <p>Salasar Balaji is the only temple of Hanuman ji in India where he has a beard and mustache. A place of deep spiritual significance for millions of devotees.</p>
        <div style="display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 1rem;">
            <div class="prayer-card" style="flex: 1 1 45%; padding: 1rem;">
                <h4>Rajbhog</h4>
                <p>11:30 AM</p>
            </div>
            <div class="prayer-card" style="flex: 1 1 45%; padding: 1rem;">
                <h4>Sandhya Aarti</h4>
                <p>07:00 PM</p>
            </div>
        </div>
        <button class="btn-book" style="margin-top: 1.5rem;">BOOK BALAJI SEVA</button>
      </div>
      <div class="about-img-container">
        <img src="/salasar.png" alt="Salasar Balaji Temple" class="about-img">
        <div class="floating-badge badge-left">Sankat Mochan</div>
      </div>
    </div>
  </section>

  <!-- Testimonials -->
  <section id="testimonials" class="section-padding" style="background: #fdf2e9;">
    <div class="section-title ornate-title">
      <h2 class="gradient-text">Devotee Experiences</h2>
      <p>Messages from devotees who booked seva with us.</p>
    </div>
    <div class="product-grid">
      <div class="testimonial-card">
        <p>The Prasad was incredibly fresh and the video proof shared by the team was very satisfying. Highly recommended for NRIs.</p>
        <div class="user-info">
          <div class="user-img"></div>
          <div><strong>Rahul Sharma</strong><br/>London, UK</div>
        </div>
      </div>
      <div class="testimonial-card">
        <p>Best service for Salasar Balaji Sawamani. They handled everything from preparation to distribution very professionally.</p>
        <div class="user-info">
          <div class="user-img"></div>
          <div><strong>Priya Mehta</strong><br/>Mumbai, India</div>
        </div>
      </div>
      <div class="testimonial-card">
        <p>I feel blessed. The Khatu Shyam sawamani was performed exactly as I requested. Thank you for this divine service.</p>
        <div class="user-info">
          <div class="user-img"></div>
          <div><strong>Ankit Verma</strong><br/>Delhi, India</div>
        </div>
      </div>
    </div>
  </section>

  <footer id="contact">
    <div class="footer-grid">
      <div class="footer-col">
        <h4>ॐ SHREE SHYAM</h4>
        <p>Your trusted partner for spiritual offerings and digital darshan services. Serving the realest human Balaji.</p>
      </div>
      <div class="footer-col">
        <h4>QUICK LINKS</h4>
        <ul style="list-style: none; padding-left: 0;">
          <li><a href="#about-khatu" style="color: white; text-decoration: none;">Temple History</a></li>
          <li><a href="#prasad" style="color: white; text-decoration: none;">Sawamani Types</a></li>
          <li><a href="#testimonials" style="color: white; text-decoration: none;">Devotee Reviews</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>CONTACT US</h4>
        <p>Salasar-Khatu Highway, Rajasthan</p>
        <p>Email: seva@divine-balaji.com</p>
        <p>Phone: +91 9414990607</p>
      </div>
    </div>
    <div class="footer-bottom">
      &copy; 2026 Divine Sawamani Services. All rights reserved. | जय श्री श्याम | जय सालासर बालाजी
    </div>
  </footer>
`

// Interactivity Scripts
const header = document.querySelector('#header');
const mobileBtn = document.querySelector('#mobile-toggle');
const navMenu = document.querySelector('#nav-menu');
const dropdowns = document.querySelectorAll('.dropdown');

// Scroll Effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Mobile Toggle
mobileBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  mobileBtn.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
});

// Mobile Dropdown Support
dropdowns.forEach(dd => {
  dd.addEventListener('click', (e) => {
    if (window.innerWidth <= 1100) {
      e.preventDefault();
      dd.classList.toggle('active');
    }
  });
});

const avatar3d = document.querySelector('#avatar-3d');

// 3D Tilt Effect
document.addEventListener('mousemove', (e) => {
  if (window.innerWidth > 1100 && avatar3d) {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    avatar3d.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) translateY(-15px)`;
  }
});

// Reset tilt on mouse out
document.addEventListener('mouseleave', () => {
  if (avatar3d) {
    avatar3d.style.transform = `rotateY(0deg) rotateX(0deg) translateY(0)`;
  }
});
