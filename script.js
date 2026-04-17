(function() {
  emailjs.init("tTlWNeGIVZcHJslDM"); // Replace with your EmailJS public key
})();

document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const age = document.getElementById("age").value;
  const status = document.getElementById("status");

  // Age validation
  if (age < 10) {
    status.innerHTML = "You must be at least 10 years old.";
    status.style.color = "red";
    return;
  }

  // Send email
  emailjs.sendForm("service_vpgz524", "template_fu3kh5r", this)
    .then(function() {
      status.innerHTML = "Message sent successfully!";
      status.style.color = "green";
    }, function(error) {
      status.innerHTML = "Failed to send message.";
      status.style.color = "red";
      console.error(error);
    });

  this.reset();
});