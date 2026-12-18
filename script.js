// Hotel Booking Form

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;

    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);

    if (checkoutDate <= checkinDate) {

        event.preventDefault();

        document.getElementById("bookingMessage").textContent =
            "Please select a valid check-out date.";

        return;
    }

});
