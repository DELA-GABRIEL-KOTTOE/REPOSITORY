const mentorshipForm = document.getElementById("mentorship-form");

if (mentorshipForm) {
  mentorshipForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("mentor-name").value.trim();
    const email = document.getElementById("mentor-email").value.trim();
    const experience = document.getElementById("experience").value.trim();
    const goal = document.getElementById("goal").value.trim();

    if (!name || !email || !experience || !goal) {
      alert("Please fill in all fields before applying for mentorship.");
      return;
    }

    alert("Application received! Thank you, " + name + ". G.K Dela will reach out to " + email + " soon.");
    mentorshipForm.reset();
  });
}

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !message) {
      alert("Please enter your name and message before sending.");
      return;
    }

    alert("Message sent! Thanks for reaching out, " + name + ".");
    contactForm.reset();
  });
}