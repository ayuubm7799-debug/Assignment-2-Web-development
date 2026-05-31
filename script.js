console.log("FoodFinder JS loaded");


function recommendRestaurant() {

  let cuisine = document.getElementById("cuisine").value;
  let budget = document.getElementById("budget").value;
  let occasion = document.getElementById("occasion").value;

  let result = "";

  if (cuisine === "italian" && budget !== "low") {
    result = "We recommend: La Bella Italia 🍝";
  }
  else if (cuisine === "japanese") {
    result = "We recommend: Sakura Sushi 🍣";
  }
  else if (cuisine === "fastfood") {
    result = "We recommend: Burger Hub 🍔";
  }
  else if (cuisine === "indian") {
    result = "We recommend: Spice Garden 🌶️";
  }
  else if (cuisine === "cafe") {
    result = "We recommend: Urban Cafe ☕";
  }
  else {
    result = "We recommend: Golden Plate ⭐";
  }

  document.getElementById("result").innerHTML = "<h2>" + result + "</h2>";


  localStorage.setItem("selectedRestaurant", result);
}



function validateForm() {

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let message = "";

  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 3) {
    message = "Name must be at least 3 characters";
  }
  else if (!emailPattern.test(email)) {
    message = "Enter a valid email address";
  }
  else if (password.length < 6) {
    message = "Password must be at least 6 characters";
  }
  else {
    message = "Registration successful!";
  }

  document.getElementById("message").innerText = message;

  return false; 
}



function makeReservation() {

  let name = document.getElementById("resName").value.trim();
  let date = document.getElementById("resDate").value;
  let guests = document.getElementById("guests").value;

  let message = "";

  let today = new Date();
  let selectedDate = new Date(date);

  if (name === "") {
    message = "Enter your name";
  }
  else if (!date) {
    message = "Select a date";
  }
  else if (selectedDate < today) {
    message = "Date cannot be in the past";
  }
  else if (guests <= 0) {
    message = "Guests must be more than 0";
  }
  else {
    message = "Reservation confirmed for " + name +
              " on " + date +
              " for " + guests + " guests 🍽️";
  }

  document.getElementById("resMessage").innerText = message;

  return false; 
}



window.onload = function () {

  let saved = localStorage.getItem("selectedRestaurant");

  if (saved && document.getElementById("restaurant")) {
    document.getElementById("restaurant").value = saved;
  }
};


window.onload = function () {
    alert("Welcome to FoodFinder 🍔");
};



function showPopup(name) {
    const popup = document.getElementById("popup");
    const text = document.getElementById("popup-text");

    text.innerText = "You selected: " + name;
    popup.style.display = "block";
}



function closePopup() {
    document.getElementById("popup").style.display = "none";
}



window.onclick = function (event) {
    const popup = document.getElementById("popup");

    if (event.target === popup) {
        popup.style.display = "none";
    }
};



function buttonClickEffect(button) {
    button.style.transform = "scale(0.9)";
    
    setTimeout(() => {
        button.style.transform = "scale(1)";
    }, 150);
}



function searchFood() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.getElementsByClassName("card");

    for (let i = 0; i < cards.length; i++) {
        let title = cards[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

        if (title.includes(input)) {
            cards[i].style.display = "inline-block";
        } else {
            cards[i].style.display = "none";
        }
    }
}