// Function to get user's geolocation
function getGeolocation() {
  const x = document.getElementById("geolocation");

  // Check if the Geolocation API is supported by the browser
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showGeolocation);
  } else {
    x.innerHTML = "Geolocation is not supported by this browser.";
  }
}

// Function to display latitude and longitude
function showGeolocation(position) {
  const x = document.getElementById("geolocation");
  x.innerHTML =
    "Latitude: " + position.coords.latitude +
    "<br>Longitude: " + position.coords.longitude;
}
