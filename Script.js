  let API_KEY = '';

  function saveKey() {
    API_KEY = document.getElementById('apiKey').value.trim();
    if (!API_KEY) {
      showMsg('API key enter karo', 'error');
      return;
    }
    showMsg('API Key saved', 'success');
  }

  async function getWeather() {
    const city = document.getElementById('city').value.trim();

    if (!API_KEY) { showMsg('Pehle API Key save karo', 'error'); return; }
    if (!city)    { showMsg('City ka naam likho', 'error'); return; }

    showMsg('Loading...', 'loading');
    document.getElementById('result').style.display = 'none';

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        showMsg('Error: ' + data.message, 'error');
        return;
      }

      document.getElementById('rCity').textContent       = data.name + ', ' + data.sys.country;
      document.getElementById('rTemp').textContent       = Math.round(data.main.temp) + ' C';
      document.getElementById('rFeels').textContent      = Math.round(data.main.feels_like) + ' C';
      document.getElementById('rDesc').textContent       = data.weather[0].description;
      document.getElementById('rHumidity').textContent   = data.main.humidity + '%';
      document.getElementById('rWind').textContent       = data.wind.speed + ' m/s';
      document.getElementById('rPressure').textContent   = data.main.pressure + ' hPa';
      document.getElementById('rVisibility').textContent = (data.visibility / 1000).toFixed(1) + ' km';
      document.getElementById('rMin').textContent        = Math.round(data.main.temp_min) + ' C';
      document.getElementById('rMax').textContent        = Math.round(data.main.temp_max) + ' C';

      document.getElementById('msg').style.display    = 'none';
      document.getElementById('result').style.display = 'block';

    } catch (e) {
      showMsg('Network error', 'error');
    }
  }

  function showMsg(text, type) {
    const el = document.getElementById('msg');
    el.textContent = text;
    el.className = type;
  }