"use strict";
const greeting = document.getElementById("greeting");
const submitBtn = document.getElementById("user-submit");
const destinationSubmitBtn = document.getElementById("destination-submit");



// Loads users name to navbar on page load
greetUser();

// Gets users name from form. The form collects telephone and email to be more adaptable, but for this function we only really need the name.
function saveUserInfo(e) {
  e.preventDefault();
  const userName = document.getElementById("user-name").value;
  localStorage.setItem("user", userName);
  greetUser();
  thankUser();
}

// Change user name in header for local storage user name

function greetUser() {
  if (localStorage.getItem("user")) {
    const currentUser = localStorage.getItem("user");
    greeting.innerHTML = `Hello, ${currentUser}!`;
  }
}

// Thanks user for signing up and clears form
function thankUser() {
  const userInfoSection = document.getElementById("get-user-info");
  userInfoSection.innerHTML = `<h4>You're in, ${localStorage.getItem(
    "user"
  )}! Thanks for signing up!</h4>`;
}

//gets users choice from form
function getDestinationChoice(e) {
  e.preventDefault();
  const destination = document.getElementById("destination-selection").value;
  // call getDestinationImages
  getDestinationImages(destination);
}

//shows the results to the page
function displayResults(resultsArray) {
  let html = "";
  resultsArray.forEach((item) => {
    html += `<div class="card m-3 d-flex flex-column justify-content-between" style="width: 18rem;">
  <img class="card-img-top" src="${item.photo}" alt="${item.description}">
  <div class="card-body d-flex justify-content-end flex-column">
    <p class="card-text">${item.description || item.fallback}</p>
    <a href="#" class="btn btn-danger">Take me there!</a>
  </div>
</div>`;
  });
  document.getElementById("results").innerHTML = html;
}

//calls Unsplash API to get inspirational travel images based on search query
function getDestinationImages(destination) {
  $.ajax({
    type: "GET",
    dataType: "json",
    url: `https://api.unsplash.com/search/photos?query=${destination}&client_id=4MeDDb28qi11Qa5aYpRiYGJgOZ_enD-faRQS87MV1hs`,
    success: function (data) {
      //on success, create data Array to pass to display function
      const dataArray = [
        {
          photo: data.results[Math.floor(Math.random() * 10)].urls.raw,
          description: data.results[Math.floor(Math.random() * 10)].description,
          fallback: `Gorgeous view of ${destination}`
        },
        {
          photo: data.results[Math.floor(Math.random() * 10)].urls.raw,
          description: data.results[Math.floor(Math.random() * 10)].description,
          fallback: `Gorgeous view of ${destination}`
        },
        {
          photo: data.results[Math.floor(Math.random() * 10)].urls.raw,
          description: data.results[Math.floor(Math.random() * 10)].description,
          fallback: `Gorgeous view of ${destination}`
        },
      ];
      console.log(data.results[0])
      displayResults(dataArray);
    },
  });
}

// jQuery accordion plugin for about section

$(function () {
  $("#about").accordion();
});

// event listeners
destinationSubmitBtn.addEventListener("click", getDestinationChoice);
submitBtn.addEventListener("click", saveUserInfo);
