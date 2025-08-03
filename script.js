document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");
  const contactList = document.getElementById("contact-list");

  let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

  function saveContacts() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }

  function renderContacts() {
    contactList.innerHTML = "";
    contacts.forEach((contact, index) => {
      const li = document.createElement("li");
      li.className = "contact-item";
      li.innerHTML = `
        <strong>${contact.name}</strong><br>
        Email: ${contact.email}<br>
        Phone: ${contact.phone}
        <span class="delete-btn" data-index="${index}">&times;</span>
      `;
      contactList.appendChild(li);
    });
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (name && email && phone) {
      contacts.push({ name, email, phone });
      saveContacts();
      renderContacts();
      contactForm.reset();
    }
  });

  contactList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      const index = e.target.getAttribute("data-index");
      contacts.splice(index, 1);
      saveContacts();
      renderContacts();
    }
  });

  renderContacts();
});
