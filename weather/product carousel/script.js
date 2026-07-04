const app_product = {
  produce: (ida) => {
    let url = `https://yuzmart.com/fa/api/torob?pageNumber=${1}`;
    fetch(url)
      .then((resp) => {
        if (!resp.ok) throw new Error(resp.statusText);
        return resp.json();
      })
      .then((data) => {
        app_product.get_product(data, ida);
      })
      .catch(console.err);
  },
  get_product: (data, ida) => {
    let wrapper = document.createElement("div");
    wrapper.setAttribute("class", "swiper-wrapper");
    let swip = wrapper;
    swip.innerHTML = data
      .map((product, idx) => {
        if (9 * ida <= idx && idx <= 9 * (1 + ida)) {
          return ` <div class="swiper-slide">
                    <div class="card">
                        <div class="imgBox">
                          <img src="../../products_image/${product.product_id}.jpg" alt="${product.title}" class="mouse" loading="lazy">
                        </div>
                        <div class="contentBox">
                          <h3>${product.title}</h3>
                          <h2 class="price">${product.price} تومان</h2>
                          <a href="${product.page_url}" class="buy" target="_blank">مشاهده کالا</a>
                        </div>

                    </div>
            </div>`;
        }
      })
      .join(" ");
    let main = document.createElement("main");
    main.setAttribute("class", "container");
    main.innerHTML = `
    <!-- Swiper -->
    <div class="swiper mySwiper">
        ${wrapper.outerHTML}
        <div class="swiper-button-next"></div>
        <div class="swiper-button-prev"></div>
        <div class="swiper-pagination"></div>
    </div>`;
    document.body.append(main);
    app_product.swiper_run();
  },
  swiper_run: () => {
    var swiper = new Swiper(".mySwiper", {
      slidesPerView: 1,
      spaceBetween: 50,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        0: {
          slidesPerView: 1,
          spaceBetween: 40,
        },
        640: {
          slidesPerView: 2,
          spaceBetween: 30,
        },
        900: {
          slidesPerView: 3,
          spaceBetween: 60,
        },
        1280: {
          slidesPerView: 4,
          spaceBetween: 60,
        },
        1660: {
          slidesPerView: 5,
          spaceBetween: 60,
        },
      },
    });
  },
};
//products app
app_product.produce(1);
// Initialize Swiper
app_product.produce(2);
