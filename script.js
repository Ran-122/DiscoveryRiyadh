function welcomeMessage(){
alert("Welcome to Discover Riyadh");
}
const contactForm = document.querySelector('form');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        
        const nameValue = document.querySelector('input[type="text"]').value;
        
        
        alert("Thank you " + nameValue + "! Your message has been sent successfully.");
        
     
        contactForm.reset();
    });
}
