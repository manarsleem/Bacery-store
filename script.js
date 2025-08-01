 document.getElementById("readMoreBtn").addEventListener("click", function () {
    alert("We are a family-owned bakery, baking fresh bread and sweets for more than 30 years with love and passion!");
  });

   document.getElementById("visitShopBtn").addEventListener("click", function () {
    location.href = "shop.html"; // غيّري الاسم لو عندك صفحة تانية
  });
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (name && email && message) {
        alert("Thank you for contacting us, " + name + "!");
        form.reset();
      } else {
        alert("Please fill out all fields.");
      }
    });