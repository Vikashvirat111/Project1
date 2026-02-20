// =======================
// HERO SLIDER
// =======================
let slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

// Auto slide every 5 seconds
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 5000);

// =======================
// TESTIMONIALS SLIDER
// =======================
const testimonialContainer = document.querySelector('.testimonials');
let testimonialIndex = 0;

function showTestimonial(index) {
  const width = testimonialContainer.children[0].offsetWidth + 20; // 20 = margin
  testimonialContainer.style.transform = `translateX(-${index * width}px)`;
}

// Auto scroll testimonials every 4 seconds
setInterval(() => {
  testimonialIndex = (testimonialIndex + 1) % testimonialContainer.children.length;
  showTestimonial(testimonialIndex);
}, 4000);

// =======================
// SCROLL REVEAL / COUNTERS
// =======================
const counters = document.querySelectorAll('.count');

function animateCounters() {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = target / 200;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(animateCounters, 10);
    } else {
      counter.innerText = target;
    }
  });
}

// Trigger counters when section is visible
window.addEventListener('scroll', () => {
  const countersSection = document.getElementById('counters');
  const sectionTop = countersSection.offsetTop - window.innerHeight + 100;
  if (window.scrollY > sectionTop) {
    animateCounters();
  }
});

// =======================
// ADMISSION FORM SUBMISSION
// =======================
const form = document.getElementById('admissionForm');
const thankYouMsg = document.getElementById('thankYou');

form.addEventListener('submit', function(e){
  e.preventDefault(); // prevent default submit
  const formData = new FormData(form);

  fetch(form.action, {
    method: form.method,
    body: formData,
    headers: { 'Accept': 'application/json' }
  }).then(response => {
    if(response.ok) {
      form.style.display = 'none';
      thankYouMsg.style.display = 'block';
    } else {
      alert('Submission failed. Please try again.');
    }
  }).catch(error => {
    alert('Submission failed. Please check your internet connection.');
  });
});

// =======================
// BACK TO TOP BUTTON (optional)
// =======================
const applyNow = document.getElementById('applyNowSticky');
window.addEventListener('scroll', () => {
  if(window.scrollY > 500){
    applyNow.style.display = 'block';
  } else {
    applyNow.style.display = 'block'; // always visible
  }
});

// Array of teachers
const teachers = [
  {
    name: "Mrs. Anjali Sharma",
    experience: "10 years of experience in Early Childhood Education",
    photo: "images/teacher1.jpg"
  },
  {
    name: "Mr. Rohan Verma",
    experience: "8 years of experience in Science and Mathematics",
    photo: "images/teacher2.jpg"
  },
  {
    name: "Ms. Priya Singh",
    experience: "5 years of experience in English and Literature",
    photo: "images/teacher3.jpg"
  },
  {
    name: "Mrs. Sunita Gupta",
    experience: "12 years of experience in Art & Creativity",
    photo: "images/teacher4.jpg"
  }
];

// Select the gallery container
const gallery = document.getElementById("teacherGallery");

// Generate teacher cards
teachers.forEach(teacher => {
  const card = document.createElement("div");
  card.classList.add("teacher-card");
  card.innerHTML = `
    <img src="${teacher.photo}" alt="${teacher.name}">
    <h4>${teacher.name}</h4>
    <p>${teacher.experience}</p>
  `;
  gallery.appendChild(card);
});

