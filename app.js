    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');

    hamburger.addEventListener('click', () => {
      nav.classList.toggle('active');
      hamburger.classList.toggle('open');
    });
      document.querySelectorAll(".collapsible-btn").forEach(btn => {
    btn.addEventListener("click", function () {
      // Close all
      document.querySelectorAll(".collapsible-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".collapsible-content").forEach(c => c.classList.remove("show"));

      // Activate clicked
      this.classList.add("active");
      this.nextElementSibling.classList.add("show");
    });
  });