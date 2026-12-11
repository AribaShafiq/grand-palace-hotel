
// Hotel Booking Form

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;
    const guests = document.getElementById("guests").value;
    const roomType = document.getElementById("roomType").value;

    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);

    if (checkoutDate <= checkinDate) {

        document.getElementById("bookingMessage").textContent =
            "Please select a valid check-out date.";

        return;
    }

    document.getElementById("bookingMessage").textContent =
        "Thank you! Your booking request for " +
        roomType + " has been received for " +
        guests + " guest(s).";

    bookingForm.reset();

});

// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("contactMessage").textContent =
        "Thank you! Your message has been received.";

    contactForm.reset();

});

