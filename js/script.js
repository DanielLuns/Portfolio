
var projects = [
  {
    title: "Dota 2 Hero Stats Explorer",
    description: "Blazor WebAssembly app that gets hero data from the OpenDota API.",
    type: "web",
    tech: "C#, Blazor, REST API",
    link: "https://danielluns.github.io/Dota2HeroStatsBrowser/"
  },
  {
    title: "Data Visualisation Dashboard",
    description: "Tableau dashboard made for my Data Visualisation CA.",
    type: "data",
    tech: "Tableau",
  },
  {
    title: "Linked Lists",
    description: "Singly linked list in C++ using pointers and dynamic memory.",
    type: "cpp",
    tech: "C++",
  },
  {
    title: "This Portfolio",
    description: "Responsive one page site built with Bootstrap.",
    type: "web",
    tech: "HTML, CSS, JavaScript, Bootstrap",
  }
];

var projectList = document.getElementById("projectList");
var filterButtons = document.querySelectorAll(".filter-btn");

var slides = document.getElementById("carouselSlides");
var dots = document.getElementById("carouselDots");
var projectModal = new bootstrap.Modal(document.getElementById("projectModal"));

function buildCarousel() {
  for (var i = 0; i < projects.length; i++) {
    var p = projects[i];
    var activeClass = "";
    if (i === 0) {
      activeClass = " active";
    }

    slides.innerHTML +=
      '<div class="carousel-item' + activeClass + '">' +
        '<div class="project-slide">' +
          '<h3>' + p.title + '</h3>' +
          '<p class="lead">' + p.description + '</p>' +
          '<button type="button" class="btn btn-warning more-btn" data-index="' + i + '">More details</button>' +
        '</div>' +
      '</div>';

    dots.innerHTML +=
      '<button type="button" data-bs-target="#projectCarousel" data-bs-slide-to="' + i + '" ' +
      'class="' + activeClass.trim() + '" aria-label="Project ' + (i + 1) + '"></button>';
  }
}


function openProject(index) {
  var p = projects[index];

  document.getElementById("projectModalTitle").textContent = p.title;
  document.getElementById("projectModalDesc").textContent = p.details || p.description;
  document.getElementById("projectModalTech").textContent = "Tech: " + p.tech;

  var linkEl = document.getElementById("projectModalLink");
  if (p.link) {
    linkEl.href = p.link;
    linkEl.classList.remove("d-none");
  } else {
    linkEl.classList.add("d-none");
  }

  projectModal.show();
}

slides.addEventListener("click", function (event) {
  if (event.target.classList.contains("more-btn")) {
    openProject(event.target.getAttribute("data-index"));
  }
});

buildCarousel();

function showProjects(filter) {
  projectList.innerHTML = "";

for (var i = 0; i < projects.length; i++) {
  var p = projects[i];

  if (filter === "all" || p.type === filter) {

    var linkButton = "";
    if (p.link) {
      linkButton = '<a href="' + p.link + '" class="btn btn-outline-primary btn-sm" target="_blank">View project</a>';
    }

    projectList.innerHTML +=
      '<div class="col-md-6 col-lg-4">' +
        '<div class="card h-100 shadow-sm">' +
          '<div class="card-body">' +
            '<h3 class="h5 card-title">' + p.title + '</h3>' +
            '<p class="card-text">' + p.description + '</p>' +
            '<p class="small text-muted"><strong>Tech:</strong> ' + p.tech + '</p>' +
            linkButton +
          '</div>' +
        '</div>' +
      '</div>';
  }
}
}

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    for (var j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    this.classList.add("active");
    showProjects(this.getAttribute("data-filter"));
  });
}

showProjects("all");
var form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("name");
  var email = document.getElementById("email");
  var message = document.getElementById("message");
  var allGood = true;

  if (name.value.trim() === "") {
    name.classList.add("is-invalid");
    allGood = false;
  } else {
    name.classList.remove("is-invalid");
    name.classList.add("is-valid");
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    email.classList.add("is-invalid");
    allGood = false;
  } else {
    email.classList.remove("is-invalid");
    email.classList.add("is-valid");
  }

  if (message.value.trim().length < 10) {
    message.classList.add("is-invalid");
    allGood = false;
  } else {
    message.classList.remove("is-invalid");
    message.classList.add("is-valid");
  }

  if (allGood) {
    var toast = new bootstrap.Toast(document.getElementById("formToast"));
    toast.show();

    var subject = encodeURIComponent("Portfolio message from " + name.value.trim());
    var body = encodeURIComponent(message.value.trim());
    window.location.href = "mailto:TODO@example.com?subject=" + subject + "&body=" + body;
  }
});
var canvas = document.getElementById("stars");
var ctx = canvas.getContext("2d");
var stars = [];
var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setupStars() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = [];

  var count = Math.floor((canvas.width * canvas.height) / 6000);
  for (var n = 0; n < count; n++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.5 + 0.3,
      speed: Math.random() * 0.25 + 0.05,
      twinkle: Math.random() * Math.PI * 2
    });
  }
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (var n = 0; n < stars.length; n++) {
    var s = stars[n];
    s.twinkle += 0.03;
    var alpha = 0.5 + Math.sin(s.twinkle) * 0.4;

    ctx.fillStyle = "rgba(255, 255, 255, " + alpha + ")";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();

    s.y += s.speed;
    if (s.y > canvas.height) {
      s.y = 0;
      s.x = Math.random() * canvas.width;
    }
  }

  if (!reduceMotion) {
    requestAnimationFrame(drawStars);
  }
}

setupStars();
drawStars();
window.addEventListener("resize", function () {
  setupStars();
  drawStars();
});