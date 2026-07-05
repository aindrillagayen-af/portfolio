document.getElementById("contactForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const data = {
        name: document.querySelector("#name").value,
        email: document.querySelector("#email").value,
        message: document.querySelector("#message").value
    };

    const response = await fetch("http://localhost:5000/contact",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(data)
    });

    const result = await response.json();

    alert("Message Sent Successfully!");
});