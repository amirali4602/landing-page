// Create our number formatter.
var formatter = new Intl.NumberFormat("fa-IR");
var swiper_arr = [];
//product app
const app_product = {
  produce: (ida) => {
    let url = `https://yuzmart.com/fa/api/torob`;
    fetch(url)
      .then((resp) => {
        if (!resp.ok) throw new Error(resp.statusText);
        return resp.json();
      })
      .then((data) => {
        app_product.get_product(data, ida, swiper_arr);
      })
      .catch(console.err);
  },
  get_product: (data, ida, swiper_arr) => {
    let wrapper = document.createElement("div");
    wrapper.setAttribute("class", "swiper-wrapper");
    let swip = wrapper;
    swip.innerHTML = data
      .map((product, idx) => {
        let sale = (1 - product.price / product.old_price) * 100;
        sale_percent = formatter.format(sale.toFixed(0)).replace("٬", ",");
        saleOff = "";
        oldPrice = "";
        if (!sale_percent.includes("ناعدد") && sale.toFixed(0) != "0") {
          saleOff = `<span class="saleOff">${formatter
            .format(sale.toFixed(0))
            .replace("٬", ",")}% تخفیف</span>`;
          oldPrice = `<span class="price">${formatter
            .format(product.old_price)
            .replace("٬", ",")} تومان</span>`;
        } else {
          saleOff = "";
          oldPrice = "";
        }
        if (24 * ida <= idx && idx <= 24 * (1 + ida)) {
          return ` <div class="swiper-slide">
                    <a href="${product.page_url}" rel="follow" target="_blank">
                    <div class="card">
                        <div class="imgBox">
                          <img src="../products_image/${
                            product.product_id
                          }.jpg?w=150&h=150" alt="${
            product.title
          }" class="mouse" loading="lazy" height="600" width="600" title="${
            product.title
          }">${saleOff}
                        </div>
                        <div class="contentBox">
                          <span class="price">${formatter
                            .format(product.price)
                            .replace("٬", ",")} تومان</span>
                          ${oldPrice}
                        </div>

                    </div>
                    </a>
            </div>`;
        }
      })
      .join(" ");
    let main = document.createElement("main");
    main.innerHTML = `
    <!-- Swiper -->
    <div id="idSwiper${ida + 1}" class="swiper mySwiper">
        ${wrapper.outerHTML}
        <div class="swiper-button-next"></div>
        <div class="swiper-button-prev"></div>
        
    </div>`;
    console.log(ida * 3 + 1);
    document
      .querySelector(
        `div.forecast-table > div > div:nth-child(${(ida + 1) * 3 - 1})`
      )
      .after(main);
    app_product.swiper_run(ida);
    app_product.swiper_run(ida);
  },
  swiper_run: (ida) => {
    console.log("Swiper : " + ida);
    swiper_arr.push(
      new Swiper(`#idSwiper${ida + 1}`, {
        slidesPerView: 1,
        spaceBetween: 50,
        loop: true,
        grabCursor: true,
        navigation: {
          nextEl: `#idSwiper${ida + 1} > div.swiper-button-next`,
          prevEl: `#idSwiper${ida + 1} > div.swiper-button-prev`,
        },
        pagination: {
          clickable: true,
        },
        keyboard: {
          enabled: true,
        },
        breakpoints: {
          0: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          350: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          380: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          640: {
            slidesPerView: 3,
            spaceBetween: 35,
          },
          900: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
          1280: {
            slidesPerView: 5,
            spaceBetween: 10,
          },
          1660: {
            slidesPerView: 6,
            spaceBetween: 20,
          },
        },
      })
    );
  },
};

//app.js
const app = {
  Result: [],
  fin: 0,
  init: async () => {
    let context = [
      {
        id: 1,
        order: 1,
        type: "city",
        name: "رشت",
        title: "هواشناسی رشت",
        lat: "37.2713",
        lon: "49.5921",
      },

      {
        type: "city",
        name: "انزلی",
        title: "هواشناسی بندر انزلی",
        lat: "37.4639",
        lon: "49.4799",
        id: 2,
      },
      {
        type: "city",
        name: "آستارا",
        title: "هواشناسی آستارا",
        lat: "38.4225",
        lon: "48.8687",
        id: 3,
      },
      {
        type: "city",
        name: "تالش",
        title: "هواشناسی تالش",
        lat: "37.7933",
        lon: "48.9045",
        id: 4,
      },
      {
        type: "city",
        name: "فومن",
        title: "هواشناسی فومن",
        lat: "37.2243",
        lon: "49.3123",
        id: 5,
      },
      {
        type: "city",
        name: "صومعه سرا",
        title: "هواشناسی صومعه سرا",
        lat: "37.3049",
        lon: "49.3178",
        id: 6,
      },
      {
        id: 7,
        order: 7,
        type: "city",
        name: "لاهیجان",
        title: "هواشناسی لاهیجان",
        lat: "37.2065",
        lon: "50.0027",
      },
      {
        id: 8,
        order: 8,
        type: "city",
        name: "رودسر",
        title: "هواشناسی رودسر",
        lat: "37.1378",
        lon: "50.2836",
      },
      {
        id: 9,
        order: 9,
        type: "city",
        name: "رودبار",
        title: "هواشناسی رودبار",
        lat: "36.8097",
        lon: "49.4161",
      },
      {
        id: 10,
        order: 10,
        type: "city",
        name: "ماسوله",
        title: "هواشناسی ماسوله",
        lat: "37.1549",
        lon: "48.9895",
      },
    ];
    for (item of context) {
      app.fetchWeather(item);
    }

    myInterval = setInterval(function () {
      if (document.querySelector("#city1") != "undefined") {
        for (let i = 0; i < 4; i++) {
          app_product.produce(i);
        }
        clearInterval(myInterval);
      }
    }, 10);
  },
  API_current: async (urlCurrent) => {
    const res = await fetch(urlCurrent);
    return await res.json();
  },
  API_daily: async (current, daily, item) => {
    await fetch(daily)
      .then((res) => res.json())
      .then((responseTwo) => {
        app.API_current(current).then(async (responseOne) => {
          await app.showWeather(responseOne.result, responseTwo, item);
        });
      });
  },
  fetchWeather: (item) => {
    let token = "391992:630c997e64fb71.51587097";
    let url_current = `https://one-api.ir/weather/?token=${token}&action=currentbylocation&lat=${item.lat}&lon=${item.lon}`;
    //let url_current = `https://one-api.ir/weather/?token=${token}&action=current&city=${item.name}`;
    let url_daily = `https://one-api.ir/weather/?token=${token}&action=dailybylocation&lat=${item.lat}&lon=${item.lon}`;
    app.API_daily(url_current, url_daily, item);
  },
  showWeather: async (resp_current, resp_daily, item) => {
    res = document.createElement("div");
    res.setAttribute("id", `city${item.id}`);
    res.setAttribute("class", "forecast-container");
    res.innerHTML = resp_daily.result.list
      .map((day, idx) => {
        if (item.id == 1 || item.id == 2) {
          loading = "eager";
        } else {
          loading = "lazy";
        }
        let dt = new Date(day.dt * 1000); //timestamp * 1000
        let sr = new Date(day.sunrise * 1000).toTimeString();
        let ss = new Date(day.sunset * 1000).toTimeString();
        let what_day;
        let forcast_header;
        if (dt.toDateString().substring(0, 3) == "Sat") {
          what_day = "شنبه";
        } else if (dt.toDateString().substring(0, 3) == "Sun") {
          what_day = "یکشنبه";
        } else if (dt.toDateString().substring(0, 3) == "Mon") {
          what_day = "دوشنبه";
        } else if (dt.toDateString().substring(0, 3) == "Tue") {
          what_day = "سه شنبه";
        } else if (dt.toDateString().substring(0, 3) == "Wed") {
          what_day = "چهارشنبه";
        } else if (dt.toDateString().substring(0, 3) == "Thu") {
          what_day = "پنج شنبه";
        } else if (dt.toDateString().substring(0, 3) == "Fri") {
          what_day = "جمعه";
        }
        if (idx == 0) {
          what_day = "آب و هوای " + what_day;
        }
        if (item.id == -1) {
          forcast_header = `<div class="forecast-header">
							<h3>
              <div class="day">${what_day}</div>
							<div class="date">${dt
                .toDateString()
                .substring(3, dt.toDateString().length)}</div>
              </h3>
						</div> <!-- .forecast-header -->`;
        } else {
          forcast_header = `<div class="forecast-header">
              <div class="day">${what_day}</div>
							<div class="date">${dt
                .toDateString()
                .substring(3, dt.toDateString().length)}</div>
						</div> <!-- .forecast-header -->`;
        }
        if (idx == 0) {
          let direction;
          if (resp_current.wind.deg >= 240 && resp_current.wind.deg <= 300) {
            direction = "شمال";
          } else if (
            resp_current.wind.deg > 300 &&
            resp_current.wind.deg <= 330
          ) {
            direction = "ش.شرق";
          } else if (
            (resp_current.wind.deg >= 330 && resp_current.wind.deg <= 360) ||
            (resp_current.wind.deg >= 0 && resp_current.wind.deg <= 30)
          ) {
            direction = "شرق";
          } else if (
            resp_current.wind.deg > 30 &&
            resp_current.wind.deg <= 60
          ) {
            direction = "ج.شرق";
          } else if (
            resp_current.wind.deg >= 60 &&
            resp_current.wind.deg <= 120
          ) {
            direction = "جنوب";
          } else if (
            resp_current.wind.deg > 120 &&
            resp_current.wind.deg <= 150
          ) {
            direction = "ج.غرب";
          } else if (
            resp_current.wind.deg >= 150 &&
            resp_current.wind.deg <= 210
          ) {
            direction = "غرب";
          } else if (
            resp_current.wind.deg >= 210 &&
            resp_current.wind.deg <= 240
          ) {
            direction = "ش.غرب";
          }

          return `
          <div class="today forecast">
						${forcast_header}
						<div class="forecast-content">
							<h2 class="location">${item.title}</h2>
							<div class="degree">
								<div class="num">${resp_current.main.temp.toFixed(0)}
                <span class="celsius-today"><sup>o</sup>C</span></div>
								<div class="forecast-icon">
									<img src="images/icons/${resp_current.weather[0].icon.substring(
                    0,
                    2
                  )}.svg" alt="${resp_current.weather[0].main}"
          title="${
            resp_current.weather[0].main
          }" width="90" height="90" loading="${loading}">
								</div>	
							</div>
              <span>
                <div><img src="images/icons/up.png" alt="بیشترین دما" title="بیشترین دما" width="21" height="21" loading="${loading}">${day.temp.max.toFixed(
            0
          )}°</div>
                <div><img src="images/icons/down.png" alt="کمترین دما" title="کمترین دما" width="21" height="21" loading="${loading}">${day.temp.min.toFixed(
            0
          )}°</div>
                <div><img src="images/icon-humidity.png" alt="رطوبت" title="رطوبت" width="21" height="21" loading="${loading}">${
            resp_current.main.humidity
          }%</div>
                <div><img src="images/icon-wind.png" alt="سرعت باد" title="سرعت باد" width="21" height="21" loading="${loading}">${(
            resp_current.wind.speed / 3.6
          ).toFixed(1)}km/h
                </div>
                <div><img src="images/icon-compass.png" style="rotate: ${
                  resp_current.wind.deg + 90
                }deg;" alt="جهت" title="جهت" width="21" height="21" loading="${loading}">${direction}</div>
              </span>
						</div>
					</div>`;
        } else if (idx < 7) {
          return `<div class="forecast">
							<div class="forecast-header">
								<div class="day">${what_day}</div>
							</div> <!-- .forecast-header -->
							<div class="forecast-content">
								<div class="forecast-icon">
									<img src="images/icons/${day.weather[0].icon.substring(0, 2)}.svg" alt="${
            day.weather[0].main
          }" width="48" height="48" loading="${loading}" title="${
            day.weather[0].main
          }">
								</div>
								<div class="degree">${day.temp.max.toFixed(0)}°</div>
								<small>${day.temp.min.toFixed(0)}°</small>
							</div>
						</div>
            `;
        }
      })
      .join(" ");
    app.Result[item.id - 1] = res.outerHTML;
    app.fin++;
    if (app.fin == 10) {
      row = document.querySelector("div.forecast-table > div.container");
      for (aaa of app.Result) {
        row.innerHTML += aaa;
      }
    }
  },
};

app.init();
