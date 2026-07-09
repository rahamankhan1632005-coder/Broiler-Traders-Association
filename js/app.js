function updateDate() {

    const today = new Date();

    document.getElementById("date").innerHTML =
    today.toLocaleDateString("en-IN",{
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"
    });

}

updateDate();