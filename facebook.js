// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getAuth, signInWithPopup, FacebookAuthProvider, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDyrmhQ7uORwZmpat0tOGayyG3HoxYWFI4",
    authDomain: "login-f7f07.firebaseapp.com",
    projectId: "login-f7f07",
    storageBucket: "login-f7f07.firebasestorage.app",
    messagingSenderId: "149723850722",
    appId: "1:149723850722:web:3d98361483a6a9b7c57bbb",
    measurementId: "G-ZZKT2YG5XY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new FacebookAuthProvider();

// Function to display messages
function showMessage(message, divId) {
    const messageDiv = document.getElementById(divId);
    if (!messageDiv) {
        console.error(`Div with ID "${divId}" not found.`);
        return;
    }
    messageDiv.style.display = "block";
    messageDiv.innerHTML = message;
    messageDiv.style.opacity = 1;
    setTimeout(() => {
        messageDiv.style.opacity = 0;
    }, 5000);
}

// Facebook Login Event Listener
document.addEventListener("DOMContentLoaded", function() {
    const facebookLoginButton = document.getElementById('facebookLogin');
    
    if (facebookLoginButton) {
        facebookLoginButton.addEventListener('click', () => {
            console.log("Attempting to log in with Facebook...");
            signInWithPopup(auth, provider)
                .then((result) => {
                    console.log("Facebook login successful:", result);
                    const user = result.user;
                    console.log("User Data:", user);  // Log user data for debugging

                    // Display success message
                    showMessage('Facebook login successful!', 'facebookMessage');

                    // Store user data in localStorage for dashboard
                    localStorage.setItem('loggedInUserId', user.uid);
                    localStorage.setItem('profilePicture', user.photoURL || '');
                    localStorage.setItem('displayName', user.displayName || 'User');
                    localStorage.setItem('email', user.email || 'Not Available');

                    // Redirect to dashboard
                    window.location.href = 'homepage.html';
                })
                .catch((error) => {
                    console.error("Error during Facebook login:", error);
                    const errorCode = error.code;
                    console.error("Error Code:", errorCode);  // Log error code for debugging
                    console.error("Error Message:", error.message);  // Log error message for debugging

                    if (errorCode === 'auth/account-exists-with-different-credential') {
                        showMessage('An account already exists with the same email address but different login credentials.', 'facebookMessage');
                    } else {
                        showMessage('Unable to log in with Facebook. Please try again later.', 'facebookMessage');
                    }
                });
        });
    } else {
        console.error('Facebook login button not found.');
    }

    // Listen for authentication state changes
    onAuthStateChanged(auth, (user) => {
        if (user) {
            console.log("User is signed in:", user);
        } else {
            console.log("No user is signed in.");
        }
    });
});
