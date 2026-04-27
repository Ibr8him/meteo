// geolocation.js 
//demander a l'utilisateur d'activer sa geolocalisation
function requestGeolocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        alert("La géolocalisation n'est pas supportée par ce navigateur.");
    }
}


function showPosition(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    const locationDiv = document.getElementById('locationResult');
    if (locationDiv) {
        locationDiv.innerHTML = `<div class='mb-2'><strong>Latitude :</strong> ${latitude} <br><strong>Longitude :</strong> ${longitude}</div>`;
    }
    // Appel automatique de la météo après géolocalisation
    fetchWeather(latitude, longitude);
}
//gérer les erreurs de geolocalisation
function showError(error) {
    switch (error.code) {
        case error.PERMISSION_DENIED:
            alert("L'utilisateur a refusé la demande de géolocalisation.");
            break;
        case error.POSITION_UNAVAILABLE:
            alert("Les informations de localisation ne sont pas disponibles.");
            break;
        case error.TIMEOUT:
            alert("La demande de géolocalisation a expiré.");
            break;
        case error.UNKNOWN_ERROR:
            alert("Une erreur inconnue est survenue.");
            break;
    }
}
// apres avoir recupere la geolocalisation, on utiliser une api pour recuperer la meteo et l'afficher
function fetchWeather(latitude, longitude) {
    const apiKey="3225465a46e36c64fe07960bda7b5762";
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;    
    const spinner = document.getElementById('locationSpinner');
    const locationDiv = document.getElementById('locationResult');
    if (spinner) spinner.classList.remove('d-none');
    if (locationDiv) locationDiv.innerHTML = spinner ? spinner.outerHTML : '';
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (spinner) spinner.classList.add('d-none');
            if (locationDiv) {
                locationDiv.innerHTML = `<div class='mb-2'><strong>Latitude :</strong> ${latitude} <br><strong>Longitude :</strong> ${longitude}</div>`;
                locationDiv.innerHTML += `<div class='mt-2'><strong>Ville :</strong> ${data.name}<br><strong>Météo :</strong> ${data.weather[0].description}<br><strong>Température :</strong> ${data.main.temp}°C</div>`;
            }
        })
        .catch(error => {
            if (spinner) spinner.classList.add('d-none');
            if (locationDiv) {
                locationDiv.innerHTML += `<div class='mt-2 text-danger'>Erreur lors de la récupération de la météo.</div>`;
            }
            console.error('Erreur:', error);
        });
} 

// recuperation de la meteo en fonction de la ville
function fetchWeatherByCity(city) {
    const apiKey="3225465a46e36c64fe07960bda7b5762";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;    
    const spinner = document.getElementById('citySpinner');
    const cityDiv = document.getElementById('cityResult');
    if (spinner) spinner.classList.remove('d-none');
    if (cityDiv) cityDiv.innerHTML = spinner ? spinner.outerHTML : '';
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (spinner) spinner.classList.add('d-none');
            if (cityDiv) {
                if (data.cod === 200) {
                    cityDiv.innerHTML = `<div><strong>Ville :</strong> ${data.name}<br><strong>Météo :</strong> ${data.weather[0].description}<br><strong>Température :</strong> ${data.main.temp}°C</div>`;
                } else {
                    cityDiv.innerHTML = `<div class='text-danger'>Erreur : ${data.message}</div>`;
                }
            }
        })
        .catch(error => {
            if (spinner) spinner.classList.add('d-none');
            if (cityDiv) {
                cityDiv.innerHTML = `<div class='text-danger'>Erreur lors de la récupération de la météo.</div>`;
            }
            console.error('Erreur:', error);
        });
}