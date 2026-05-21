document.getElementById("contact-form")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
    document.querySelector('input[name="name"]').value.trim();

    let email =
    document.querySelector('input[name="email"]').value.trim();

    let subject =
    document.querySelector('input[name="subject"]').value.trim();

    let message =
    document.querySelector('textarea[name="message"]').value.trim();

    if(name === ""){
        alert("Please enter your name");
        return;
    }

    if(email === ""){
        alert("Please enter your email");
        return;
    }

    if(!email.includes("@")){
        alert("Enter a valid email");
        return;
    }

    if(subject === ""){
        alert("Please enter subject");
        return;
    }

    if(message === ""){
        alert("Please enter message");
        return;
    }

    alert("Message Sent Successfully!");

    document.getElementById("contact-form").reset();

});