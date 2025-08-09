document.getElementById('myButton').addEventListener('click', function() {
    alert('gw hanya nyoba sampe sini dulu next nya gw mau lebih.');
        // Add a class to trigger a CSS animation
        myButton.classList.add('clicked');

        // Remove the class after the animation completes
        setTimeout(() => {
            myButton.classList.remove('clicked');
        }, 300); // Match this duration to your CSS animation duration
   
    });
