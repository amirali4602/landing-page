const single_weather = {
  fetchWeather: (lat, lon, city, id) => {
    let key = "6d36a33553adcc93fb2707a350cf0829";
    let lang = "fa";
    let units = "metric";
    let url = `https://api.openweathermap.org/data/2.8/onecall?lat=${lat}&lon=${lon}&appid=${key}&units=${units}&lang=${lang}`;
    fetch(url)
      .then((resp) => {
        if (!resp.ok) throw new Error(resp.statusText);
        return resp.json();
      })
      .then((data) => {
        single_weather.showWeather(data, city);
      })
      .catch(console.err);
  },
  showWeather: (data, city) => {
    let current = resp.current;
    let hourly = resp.hourly;
    let daily = resp.daily;
  },
};
