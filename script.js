// Mobile menu toggle
      const mobileMenuBtn = document.getElementById("mobileMenuBtn");
      const navLinks = document.getElementById("navLinks");

      mobileMenuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        mobileMenuBtn.innerHTML = navLinks.classList.contains("active")
          ? '<i class="fas fa-times"></i>'
          : '<i class="fas fa-bars"></i>';
      });

      // Close mobile menu when clicking a link
      document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("active");
          mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
      });

      // Header shadow on scroll
      window.addEventListener("scroll", () => {
        const header = document.querySelector("header");
        if (window.scrollY > 50) {
          header.style.boxShadow = "0 10px 20px rgba(0, 0, 0, 0.1)";
        } else {
          header.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.05)";
        }
      });
      // Contact Form Submission
      document
        .getElementById("contactForm")
        .addEventListener("submit", function (e) {
          e.preventDefault();

          // Get form values
          const name = document.getElementById("name").value;
          const email = document.getElementById("email").value;
          const subject = document.getElementById("subject").value;
          const message = document.getElementById("message").value;

          // Simple validation
          if (!name || !email || !message) {
            alert("Please fill in all required fields (Name, Email, Message)");
            return;
          }

          // Here you would normally send the form data to a server
          // For now, we'll just show a success message
          alert(
            `Thank you ${name}! Your message has been sent. I'll get back to you at ${email} soon.`,
          );

          // Reset form
          this.reset();
        });


  (function(){
    emailjs.init("fNQi4RFldSkedbSP-"); // <-- Replace with your EmailJS User ID
  })();

  document.getElementById('contactForm').addEventListener('submit', function(event){
    event.preventDefault(); // Prevent page reload

    emailjs.sendForm('service_k1pfgyd', 'template_sq67b0r', this)
      .then(function(){
        alert('Message sent successfully! ✅');
        document.getElementById('contactForm').reset();
      }, function(error){
        alert('Failed to send message: ' + JSON.stringify(error));
      });
  });
