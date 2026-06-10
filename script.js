const form = document.getElementById("bookingForm");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const name = document.getElementById("name").value;
        const car = document.getElementById("car").value;

        document.getElementById("message").innerHTML =
        "Thank you, " + name +
        "! Your booking request for the " +
        car +
        " has been submitted successfully.";

        form.reset();
    });

}