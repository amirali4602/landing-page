replacement = ["div.simple-title.group-head > span", "فروش", "خرید"];
page_links = [
  "https://yuzmart.com/fa/groupproduct/243306",
  "https://yuzmart.com/fa/groupproduct/243304",
  "https://yuzmart.com/fa/groupproduct/243305",
];
parents_link = ["https://yuzmart.com/fa/category/544383-wholesale"];
parents = ["فروش کارتنی"];
page_links_full = [
  "https://yuzmart.com/fa/groupproduct/243305-فروش-کارتنی-محصولات-پلیمری",
  "https://yuzmart.com/fa/groupproduct/243304-فروش-کارتنی-محصولات-سلولزی",
  "https://yuzmart.com/fa/groupproduct/243305-فروش-کارتنی-محصولات-پلیمری",
];
function birth_crumbs(
  parents,
  parents_link,
  page_links,
  page_links_full,
  replacement
) {
  for (let i = 0; i < page_links.length; i++) {
    if (location.href.includes(page_links[i])) {
      ld = document.querySelector('[type="application/ld+json"]');
      parent = ",";
      crumb_parents = "";
      for (j = 0; j < parents.length; j++) {
        parent += `{
                                    "@type": "ListItem", 
                                    "position": ${j + 2}, 
                                    "name": "${parents[j]}",
                                    "item": "${parents_link[j]}"  
                                },`;
        crumb_parents += `<a href="${parents_link[j]}">${parents[j]}</a>
                        <i class="fa fa-angle-left"></i>`;
      }

      ld.innerHTML = `
                            {
                            "@context": "https://schema.org/", 
                            "@type": "BreadcrumbList", 
                            "itemListElement": [{
                                "@type": "ListItem", 
                                "position": 1, 
                                "name": "یوزمارت",
                                "item": "https://yuzmart.com/fa"  
                            }${parent}{
                                "@type": "ListItem", 
                                "position": ${j + 2}, 
                                "name": "${document
                                  .querySelector(replacement[0])
                                  .innerText.replace(
                                    replacement[1],
                                    replacement[2]
                                  )}",
                                "item": "${page_links_full[i]}"  
                            }]
                            }
                            `;
      crumbs = document.querySelector("div.crumbs");
      crumbs.innerHTML = `
                        <a href="/fa">یوزمارت</a>
                        <i class="fa fa-angle-left"></i>
                                ${crumb_parents}
                                <a href="${page_links_full[i]}">${document
        .querySelector(replacement[0])
        .innerText.replace(replacement[1], replacement[2])}</a>
                                <i class="fa fa-angle-left"></i>
                                `;
    }
  }
}
birth_crumbs(parents, parents_link, page_links, page_links_full, replacement);
