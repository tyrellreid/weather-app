class WeatherApp {
    constructor() {
        this.apiKey = '8cc5a939a253483eaa5165444250510'; // Get your free key from https://www.weatherapi.com/
        this.baseUrl = 'https://api.weatherapi.com/v1/current.json';
        
        this.initializeElements();
        this.bindEvents();
        this.loadDefaultWeather();
    }

    initializeElements() {
        this.cityInput = document.getElementById('cityInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.locationBtn = document.getElementById('locationBtn');
        this.weatherContainer = document.getElementById('weatherContainer');
        this.loading = document.getElementById('loading');
        this.weatherCard = document.getElementById('weatherCard');
        this.error = document.getElementById('error');
        this.errorMessage = document.getElementById('errorMessage');
        
        // Weather display elements
        this.cityName = document.getElementById('cityName');
        this.country = document.getElementById('country');
        this.temp = document.getElementById('temp');
        this.weatherIcon = document.getElementById('weatherIcon');
        this.description = document.getElementById('description');
        this.visibility = document.getElementById('visibility');
        this.humidity = document.getElementById('humidity');
        this.windSpeed = document.getElementById('windSpeed');
        this.feelsLike = document.getElementById('feelsLike');
    }

    bindEvents() {
        this.searchBtn.addEventListener('click', () => this.searchWeather());
        this.locationBtn.addEventListener('click', () => this.getCurrentLocationWeather());
        this.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchWeather();
            }
        });
    }

    async loadDefaultWeather() {
        // Try to get user's location first, fallback to a default city
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => this.getWeatherByCoords(position.coords.latitude, position.coords.longitude),
                () => this.getWeatherByCity('London'), // Fallback to London
                { timeout: 10000 }
            );
        } else {
            this.getWeatherByCity('London');
        }
    }

    async searchWeather() {
        const city = this.cityInput.value.trim();
        if (!city) {
            this.showError('Please enter a city name');
            return;
        }
        
        this.showLoading();
        try {
            await this.getWeatherByCity(city);
        } catch (error) {
            this.showError(error.message || 'City not found. Please try a different city.');
        }
    }

    async getCurrentLocationWeather() {
        if (!navigator.geolocation) {
            this.showError('Geolocation is not supported by this browser.');
            return;
        }

        this.showLoading();
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    await this.getWeatherByCoords(position.coords.latitude, position.coords.longitude);
                } catch (error) {
                    this.showError('Unable to get weather for your location.');
                }
            },
            (error) => {
                let errorMsg = 'Unable to get your location. ';
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMsg += 'Please allow location access.';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMsg += 'Location information is unavailable.';
                        break;
                    case error.TIMEOUT:
                        errorMsg += 'Location request timed out.';
                        break;
                    default:
                        errorMsg += 'An unknown error occurred.';
                        break;
                }
                this.showError(errorMsg);
            },
            { timeout: 10000, enableHighAccuracy: true }
        );
    }

    async getWeatherByCity(city) {
        try {
            const response = await fetch(`${this.baseUrl}?key=${this.apiKey}&q=${encodeURIComponent(city)}&aqi=no`);
            
            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error('Invalid API key. Please check your WeatherAPI key.');
                } else if (response.status === 429) {
                    throw new Error('API rate limit exceeded. Please try again later.');
                } else if (response.status === 400) {
                    throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
                } else {
                    throw new Error(`API error: ${response.status}`);
                }
            }
            
            const data = await response.json();
            this.displayWeather(data);
        } catch (error) {
            console.error('Error in getWeatherByCity:', error);
            throw error;
        }
    }

    async getWeatherByCoords(lat, lon) {
        try {
            const response = await fetch(`${this.baseUrl}?key=${this.apiKey}&q=${lat},${lon}&aqi=no`);
            
            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error('Invalid API key. Please check your WeatherAPI key.');
                } else if (response.status === 429) {
                    throw new Error('API rate limit exceeded. Please try again later.');
                } else {
                    throw new Error(`API error: ${response.status}`);
                }
            }
            
            const data = await response.json();
            this.displayWeather(data);
        } catch (error) {
            console.error('Error in getWeatherByCoords:', error);
            throw error;
        }
    }

    displayWeather(data) {
        this.hideLoading();
        this.hideError();
        
        // Update location
        this.cityName.textContent = data.location.name;
        this.country.textContent = data.location.country;
        
        // Update temperature
        this.temp.textContent = Math.round(data.current.temp_c);
        
        // Update weather icon and description
        const weather = data.current.condition;
        this.weatherIcon.className = this.getWeatherIcon(weather.text);
        this.description.textContent = weather.text;
        
        // Update weather details
        this.visibility.textContent = `${data.current.vis_km} km`;
        this.humidity.textContent = `${data.current.humidity}%`;
        this.windSpeed.textContent = `${data.current.wind_kph} km/h`;
        this.feelsLike.textContent = `${Math.round(data.current.feelslike_c)}°C`;
        
        this.showWeatherCard();
    }

    getWeatherIcon(conditionText) {
        const text = conditionText.toLowerCase();
        
        if (text.includes('sunny') || text.includes('clear')) {
            return 'fas fa-sun';
        } else if (text.includes('partly cloudy') || text.includes('few clouds')) {
            return 'fas fa-cloud-sun';
        } else if (text.includes('cloudy') || text.includes('overcast')) {
            return 'fas fa-cloud';
        } else if (text.includes('rain') && (text.includes('heavy') || text.includes('shower'))) {
            return 'fas fa-cloud-showers-heavy';
        } else if (text.includes('rain') || text.includes('drizzle')) {
            return 'fas fa-cloud-rain';
        } else if (text.includes('thunderstorm') || text.includes('storm')) {
            return 'fas fa-bolt';
        } else if (text.includes('snow') || text.includes('sleet')) {
            return 'fas fa-snowflake';
        } else if (text.includes('mist') || text.includes('fog') || text.includes('haze')) {
            return 'fas fa-smog';
        } else if (text.includes('wind')) {
            return 'fas fa-wind';
        } else {
            return 'fas fa-cloud';
        }
    }

    showLoading() {
        this.loading.style.display = 'block';
        this.weatherCard.style.display = 'none';
        this.error.style.display = 'none';
    }

    hideLoading() {
        this.loading.style.display = 'none';
    }

    showWeatherCard() {
        this.weatherCard.style.display = 'block';
    }

    showError(message) {
        this.hideLoading();
        this.weatherCard.style.display = 'none';
        this.error.style.display = 'block';
        this.errorMessage.textContent = message;
    }

    hideError() {
        this.error.style.display = 'none';
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});

// Service Worker registration for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

