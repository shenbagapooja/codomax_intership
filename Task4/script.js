
// Contact Form Validation

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (!name || !email || !subject || !message) {
            formMessage.textContent = "Please fill in all fields.";
            return;
        }

        formMessage.textContent =
            "Thank you, " + name + "! Your form has been submitted successfully.";

        contactForm.reset();
    });
}

// FAQ Accordion

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function(item) {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", function() {

        faqItems.forEach(function(otherItem) {
            if (otherItem !== item) {
                otherItem.classList.remove("active");
                otherItem.querySelector(".faq-answer").style.maxHeight = null;
            }
        });

        item.classList.toggle("active");

        if (item.classList.contains("active")) {
            answer.style.maxHeight = answer.scrollHeight + "px";
        } else {
            answer.style.maxHeight = null;
        }
    });
});
