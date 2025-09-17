 // Form validation function
        function validateForm(event) {
            // Prevent form submission
            event.preventDefault();
    
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
    
            const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    
            if (!name || !email || !message) {
                alert('Please fill out all fields!');
                return;
            }
    
            if (!emailPattern.test(email)) {
                alert('Please enter a valid email address!');
                return;
            }
    
            // ✅ If validation passes
            alert('Thank you for reaching out! Your message has been recorded (not submitted to server).');
    
            // Optional: Clear the form
            document.getElementById('name').value = '';
            document.getElementById('email').value = '';
            document.getElementById('message').value = '';
        }
    
        // Attach event listener for form submission
        document.querySelector('form').addEventListener('submit', validateForm);