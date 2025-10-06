# Weather App 🌤️

A modern, responsive weather application that uses external APIs to provide real-time weather information for any city worldwide.

## Features

- 🌍 **Global Weather Data**: Get weather information for any city worldwide
- 📍 **Current Location**: Automatically detect and show weather for your current location
- 🔍 **City Search**: Search for weather in specific cities
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- ⚡ **Real-time Data**: Live weather updates using OpenWeatherMap API
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations
- 🌡️ **Detailed Information**: Temperature, humidity, wind speed, visibility, and more

## Demo

Open `index.html` in your web browser to see the weather app in action!

## Setup Instructions

### 1. Get an API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to the API keys section
4. Copy your API key

### 2. Configure the API Key

1. Open `script.js`
2. Find the line: `this.apiKey = 'YOUR_API_KEY_HERE';`
3. Replace `'YOUR_API_KEY_HERE'` with your actual API key
4. Save the file

### 3. Run the Application

1. Open `index.html` in your web browser
2. Allow location access when prompted (optional)
3. Start searching for weather information!

## File Structure

```
weather-app/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality and API integration
└── README.md           # This file
```

## API Integration

This app uses the **OpenWeatherMap API** which provides:

- Current weather data
- 5-day weather forecasts
- Weather alerts
- Historical weather data
- Geocoding services

### API Endpoints Used

1. **Geocoding API**: Convert city names to coordinates
   ```
   https://api.openweathermap.org/geo/1.0/direct
   ```

2. **Current Weather API**: Get current weather data
   ```
   https://api.openweathermap.org/data/2.5/weather
   ```

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Features Explained

### Search Functionality
- Type any city name and press Enter or click the search button
- Supports cities worldwide with proper geocoding

### Location Services
- Click the location button to get weather for your current position
- Requires browser location permission
- Falls back to default city if location is denied

### Weather Information Displayed
- **Temperature**: Current temperature in Celsius
- **Weather Condition**: Clear, cloudy, rainy, etc.
- **Humidity**: Air humidity percentage
- **Wind Speed**: Wind speed in km/h
- **Visibility**: Visibility distance in kilometers
- **Feels Like**: Apparent temperature

### Error Handling
- City not found errors
- Network connection issues
- Location permission denied
- API rate limit exceeded

## Customization

### Changing the Default City
In `script.js`, modify the fallback city:
```javascript
() => this.getWeatherByCity('London'), // Change 'London' to your preferred city
```

### Styling Modifications
- Edit `styles.css` to change colors, fonts, or layout
- Modify the gradient background in the `body` selector
- Adjust responsive breakpoints in media queries

### Adding More Weather Data
The OpenWeatherMap API provides additional data that can be displayed:
- UV Index
- Air Quality Index
- Sunrise/Sunset times
- Pressure
- Dew Point

## Troubleshooting

### Common Issues

1. **"City not found" error
   - Check spelling of city name
   - Try using country code (e.g., "London, UK")

2. **Location not working**
   - Ensure location services are enabled
   - Check browser permissions
   - Try using HTTPS (required for geolocation)

3. **API errors**
   - Verify your API key is correct
   - Check if you've exceeded the free tier limits
   - Ensure you have an active internet connection

### API Rate Limits

The free OpenWeatherMap API has limits:
- 1,000 calls per day
- 60 calls per minute

For higher limits, consider upgrading to a paid plan.

## Future Enhancements

Potential features to add:
- 5-day weather forecast
- Weather alerts and notifications
- Favorite cities list
- Weather history
- Dark/light theme toggle
- Weather maps
- Offline functionality with service workers

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Verify your API key is correctly configured
3. Ensure you have a stable internet connection
4. Try refreshing the page

---

**Happy Weather Tracking! 🌤️**
