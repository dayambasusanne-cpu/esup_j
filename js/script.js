// ----------------------
// Gestion du menu burger
// ----------------------
document.addEventListener("DOMContentLoaded", () => {
  const burgerBtn = document.getElementById("burgerBtn");
  const mainNav = document.getElementById("mainNav");

  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener("click", () => {
      burgerBtn.classList.toggle("active");
      mainNav.classList.toggle("show");
    });

    // Fermer le menu quand on clique sur un lien
    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        burgerBtn.classList.remove("active");
        mainNav.classList.remove("show");
      });
    });
  }
});

// ----------------------
// Horloge dynamique (Accueil)
// ----------------------
function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  const timeDisplay = `${hours}:${minutes}:${seconds}`;
  const clockElement = document.getElementById("currentTime");

  if (clockElement) {
    clockElement.textContent = timeDisplay;
  }
}

setInterval(updateClock, 1000);
updateClock();

// ----------------------
// Filtrage des enseignants
// ----------------------
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("teacherSearch");
  const gradeFilter = document.getElementById("gradeFilter");
  const resetBtn = document.getElementById("resetTeachers");
  const teachersList = document.getElementById("teachersList");
  const teachersCount = document.getElementById("teachersCount");

  if (searchInput && gradeFilter && resetBtn && teachersList) {
    const teacherCards = teachersList.querySelectorAll(".card-teacher, .card.teacher");

    function filterTeachers() {
      const searchTerm = searchInput.value.toLowerCase().trim();
      const gradeTerm = gradeFilter.value;
      let visibleCount = 0;

      teacherCards.forEach(card => {
        const grade = card.dataset.grade;
        const subjects = card.dataset.subjects.toLowerCase();
        const name = card.querySelector("h3").textContent.toLowerCase();

        const matchesSearch = !searchTerm || name.includes(searchTerm) || subjects.includes(searchTerm);
        const matchesGrade = !gradeTerm || grade === gradeTerm;

 if (matchesSearch && matchesGrade) {
          card.style.display = "";
          visibleCount++;
        } else {
          card.style.display = "none";
        }
      });

      if (teachersCount) {
        teachersCount.textContent = `${visibleCount} enseignant${visibleCount > 1 ? "s" : ""} affiché${visibleCount > 1 ? "s" : ""}`;
      }
    }

    searchInput.addEventListener("input", filterTeachers);
    gradeFilter.addEventListener("change", filterTeachers);
    resetBtn.addEventListener("click", () => {
      searchInput.value = "";
      gradeFilter.value = "";
      filterTeachers();
    });

    // Initialisation
    filterTeachers();
  }
});
// ----------------------
// Filtrage de l’agenda
// ----------------------
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-buttons button");
  const events = document.querySelectorAll(".event-card");

  if (filterButtons.length > 0 && events.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener("click", () => {
        const filter = button.getAttribute("data-filter");

        events.forEach(event => {
          const month = event.getAttribute("data-month");

          if (filter === "all" || month === filter) {
            event.style.display = "";
          } else {
            event.style.display = "none";
          }
        });
      });
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const dayFilter = document.getElementById("dayFilter");
  const timeFilter = document.getElementById("timeFilter");
  const resetBtn = document.getElementById("resetSchedule");
  const rows = document.querySelectorAll(".schedule-table tbody tr");

  function filterSchedule() {
    const selectedDay = dayFilter.value;
    const selectedTime = timeFilter.value;

    rows.forEach(row => {
      const rowDay = row.getAttribute("data-day");
      const cell = selectedTime ? row.querySelector(`[data-time="${selectedTime}"]`) : null;

      const matchDay = !selectedDay || rowDay === selectedDay;
      const matchTime = !selectedTime || (cell && cell.textContent.trim() !== "");

      row.style.display = (matchDay && matchTime) ? "" : "none";
    });
  }

  dayFilter.addEventListener("change", filterSchedule);
  timeFilter.addEventListener("change", filterSchedule);
  resetBtn.addEventListener("click", () => {
    dayFilter.value = "";
    timeFilter.value = "";
    filterSchedule();
  });
});
// ----------------------
// Validation du formulaire de contact
// ----------------------
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      let isValid = true;

      // Réinitialiser les erreurs
      document.querySelectorAll(".error").forEach(el => el.textContent = "");

      // Vérification du nom
      const name = document.getElementById("name");
      if (name.value.trim() === "") {
        document.getElementById("error-name").textContent = "Veuillez entrer votre nom complet.";
        isValid = false;
      }

      // Vérification de l'email
      const email = document.getElementById("email");
      const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      if (email.value.trim() === "") {
        document.getElementById("error-email").textContent = "Veuillez entrer votre adresse email.";
        isValid = false;
      } else if (!emailPattern.test(email.value.trim())) {
        document.getElementById("error-email").textContent = "Adresse email invalide.";
        isValid = false;
      }

      // Vérification du sujet
      const subject = document.getElementById("subject");
      if (subject.value.trim() === "") {
        document.getElementById("error-subject").textContent = "Veuillez entrer le sujet.";
        isValid = false;
      }

      // Vérification du message
      const message = document.getElementById("message");
      if (message.value.trim() === "") {
        document.getElementById("error-message").textContent = "Veuillez entrer votre message.";
        isValid = false;
      }

      // Statut du formulaire
      const status = document.getElementById("formStatus");
      if (isValid) {
        status.textContent = "Formulaire envoyé avec succès ✅";
        status.style.color = "green";
        form.reset();
      } else {
        status.textContent = "Veuillez corriger les erreurs ci-dessus ❌";
        status.style.color = "red";
      }
    });
  }
});

// ----------------------
// Filtrage des filières (Page filières)
// ----------------------
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("filieresSearch");
  const durationSelect = document.getElementById("durationFilter");
  const resetBtn = document.getElementById("resetFilieres");
  const filieres = document.querySelectorAll(".filieres-grid .filiere");

  if (searchInput && durationSelect && resetBtn && filieres.length > 0) {
    function filterFilieres() {
      const keyword = searchInput.value.toLowerCase().trim();
      const duration = durationSelect.value;

      filieres.forEach(filiere => {
        const text = filiere.textContent.toLowerCase();
        const filiereDuration = filiere.getAttribute("data-duration");

        const matchesKeyword = keyword === "" || text.includes(keyword);
        const matchesDuration = duration === "" || filiereDuration === duration;

        filiere.style.display = (matchesKeyword && matchesDuration) ? "" : "none";
      });
    }

    searchInput.addEventListener("input", filterFilieres);
    durationSelect.addEventListener("change", filterFilieres);

    resetBtn.addEventListener("click", () => {
      searchInput.value = "";
      durationSelect.value = "";
      filterFilieres();
    });
  }
});