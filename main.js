const apiKey = "d335464e9d6f1163ae2044b95e31cde0";
const temperatures = document.querySelector(".temperaturs");
const weatherLokasi = document.querySelector(".location");
const input = document.querySelector("#input");
const weatherform = document.querySelector(".search-btn");
const logoTemp = document.querySelector(".logoTemp");
const kelembapan = document.querySelector(".humidity");
const kecepatan = document.querySelector(".kecepatan");

weatherform.addEventListener("click", async function (event) {
  event.preventDefault();
  const cityName = input.value;

  if (cityName) {
    const weatherData = await getDataWeather(cityName);

    if (weatherData) {
      updateWeatherDisplay(weatherData);
    } else {
      weatherLokasi.textContent = "Please enter city name location";
      temperatures.textContent = "";
    }
  } else {
    weatherLokasi.textContent = "Please enter city name location";
    temperatures.textContent = "Not Found";
  }
});

async function getDataWeather(cityName) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(`Data Not Found ${response.status}`);
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.log("error Bro", error);
    return null;
  }
}

function updateWeatherDisplay(data) {
  const temp = data.main.temp;
  const description = data.weather[0].description;
  const city = data.name;
  const weatherMain = data.weather[0].main;
  const Humidity = data.main.humidity;
  const Visibility = data.wind.speed;

  console.log(weatherMain);

  updateWeatherIcon(weatherMain);
  temperatures.textContent = `${temp}°C`;
  weatherLokasi.textContent = `Weather in, ${city}, ${description}`;
  kelembapan.textContent = `${Humidity}%`;
  kecepatan.textContent = `${Visibility}km/h`;
}

function updateWeatherIcon(weatherCondotion) {
  let iconSrc;
  switch (weatherCondotion) {
    case `Clouds`:
      iconSrc = `images/clouds.png`;
      break;
    case "Clear":
      iconSrc = "images/clear.png";
      break;
    case "Rain":
      iconSrc = "images/rain.png";
      break;
    case "Mist":
    case "Fog":
      iconSrc = "images/mist.png";
      break;
    case "Snow":
      iconSrc = "images/snow.png";
      break;
    default:
      iconSrc = "images/clear.png"; // Gambar default jika kondisi tidak dikenal
      break;
  }

  logoTemp.src = iconSrc;
}

// Dapatkan objek tanggal saat ini
let sekarang = new Date();
let namaHari = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
let months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

let jam = sekarang.getHours();

let menit = sekarang.getMinutes();

let hari = sekarang.getDay();
let date = sekarang.getDate();

let hariIni = namaHari[hari];
let bulan = sekarang.getMonth();

let monthNow = months[bulan];

let tahun = sekarang.getFullYear();

let jamFormatted = jam < 10 ? "0" + jam : jam;
let menitFormatted = menit < 10 ? "0" + menit : menit;

// Gabungkan menjadi string
let waktuSekarang = `${jamFormatted}:${menitFormatted}`;
let tanggalSekarang = `${hariIni} ${date} ${monthNow} ${tahun}`;

// Tampilkan di konsol atau elemen HTML
console.log(`Waktu: ${waktuSekarang}`);
console.log(`Tanggal: ${tanggalSekarang}`);

// Atau, tampilkan di elemen HTML dengan ID tertentu
document.getElementById("waktu").innerText = waktuSekarang;
document.getElementById("tanggal").innerText = tanggalSekarang;
