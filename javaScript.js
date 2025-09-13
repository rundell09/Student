 // Import Firebase modules
 import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
 import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";
 import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";

// Firebase initialization and functions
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
 const db = getFirestore(app);
 const auth = getAuth();
document.addEventListener('DOMContentLoaded', function() {
    // Navigation menu for mobile (hamburger menu)
    const nav = document.querySelector('nav');
    const navLinks = document.querySelector('.nav__links');
    const hamburger = document.querySelector('.hamburger');
    let lastScroll = 0;

    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.querySelector('i').classList.toggle('ri-menu-line');
        hamburger.querySelector('i').classList.toggle('ri-close-line');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.add('ri-menu-line');
            hamburger.querySelector('i').classList.remove('ri-close-line');
        }
    });

    // Sticky navigation on scroll
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > lastScroll && currentScroll > 100) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animate sections on scroll
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe all major sections
    const sections = document.querySelectorAll('.section__container');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Login button functionality
    const loginBtn = document.querySelector('.btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            // Add your login logic here
            alert('Login functionality coming soon!');
        });
    }

    // Newsletter subscription in footer
    const subscribeSection = document.querySelector('.subscribe__container');
    if (subscribeSection) {
        // Create and append subscription form
        const form = document.createElement('form');
        form.classList.add('subscribe__form');
        form.innerHTML = `
            <input type="email" placeholder="Enter your email address" required>
            <button type="submit" class="btn">Subscribe</button>
        `;
        
        subscribeSection.appendChild(form);

        // Handle form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.querySelector('input[type="email"]').value;
            alert(`Thank you for subscribing with: ${email}`);
            e.target.reset();
        });
    }

    // Add hover effects to memory cards
    const memoryCards = document.querySelectorAll('.memories__card');
    memoryCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
            card.style.transition = 'transform 0.3s ease';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // Add animation to traveller cards
    const travellerCards = document.querySelectorAll('.travellers__card');
    travellerCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'scale(1.05)';
            card.style.transition = 'transform 0.3s ease';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'scale(1)';
        });
    });

    
   

    // Listen for authentication state changes
    onAuthStateChanged(auth, (user) => {
        console.log(user ? "User is signed in:" : "No user is signed in.");
    });

    // Function to book a flight
    async function bookFlight(flightDetails) {
        try {
            const docRef = await addDoc(collection(db, "bookings"), flightDetails);
            console.log("Flight booked with ID: ", docRef.id);
            alert("Flight booked successfully!");
        } catch (e) {
            console.error("Error adding document: ", e);
            alert("Error booking flight. Please try again.");
        }
    }

    // Function to handle flight booking
    const searchFlightsButton = document.getElementById('searchFlights');
    const flightList = document.querySelector('.flight-list');

    // Example flight data (this would typically come from your database)
    const flights = [
        { id: 1, from: "New York", to: "Los Angeles", date: "2023-12-01" },
        { id: 2, from: "Chicago", to: "Miami", date: "2023-12-05" }
    ];

    // Display flights
    flights.forEach(flight => {
        const flightItem = document.createElement('div');
        flightItem.classList.add('flight-item');
        flightItem.innerHTML = `
            <h3>Flight ${flight.id}</h3>
            <p>From: ${flight.from}</p>
            <p>To: ${flight.to}</p>
            <p>Date: ${flight.date}</p>
            <button class="book-button" data-id="${flight.id}">Book Now</button>
        `;
        flightList.appendChild(flightItem);
    });
    

    // Event listener for booking flights
    flightList.addEventListener('click', (event) => {
        if (event.target.classList.contains('book-button')) {
            const flightId = event.target.getAttribute('data-id');
            const flightDetails = flights.find(flight => flight.id == flightId);
            if (flightDetails) {
                bookFlight(flightDetails);
            }
        }
    });
    
    
});
const videoElement = document.querySelector('.video-container video');

// Ensure the video plays and does not pause
videoElement.addEventListener('pause', () => {
  videoElement.play();
});




