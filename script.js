// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded successfully');
    
    // Get the button element
    const button = document.getElementById('btn');
    
    // Add click event listener
    button.addEventListener('click', function() {
        alert('Hello! You clicked the button! 🎉');
        console.log('Button clicked');
    });
    
    // Log initial message
    console.log('My First Project is running');
});
