var checkExistL = setInterval(function () {
  if (
    document.body.contains(document.querySelector("#showcase-example-1 img"))
  ) {
    try {
      // create references to the modal...
      var modal = document.getElementById("myModal");
      // to all images -- note I'm using a class!
      var images = document.querySelectorAll("#showcase-example-1 img");
      // deleting filter

      // and the caption in the modal
      var captionText = document.getElementById("caption");
      document
        .querySelector("button.btn.btn-primary")
        .setAttribute("aria-label", "search");
      document
        .querySelector("button.btn.btn-default.dropdown-toggle")
        .setAttribute("aria-label", "dropdown filter");
      // Go through all of the images with our custom class
      for (var i = 0; i < images.length; i++) {
        var img = images[i];
        // and attach our click listener for this image.
        img.onclick = function (evt) {
          //console.log(evt);
          imageHolder = document.getElementById("img01");
          modalImg = document.createElement("img");
          modalImg.setAttribute("class", "img-modal-content");
          modalImg.setAttribute("id", "img01");
          modalImg.setAttribute("width", "600");
          modalImg.setAttribute("height", "600");
          modalImg.setAttribute("style", "height: auto;");
          imageHolder.replaceWith(modalImg);
          imageHolder.remove();
          modal.style.display = "block";
          modalImg.src = this.src.replace("?w=100&h=100", "");
          modalImg.alt = this.alt.replace("قیمت ", "");
          modalImg.title = this.title;
          modalImg.loading = "eager";
          captionText.innerHTML = this.alt;
        };
      }

      var span = document.querySelector("#myModal > span");

      span.onclick = function () {
        modal.style.display = "none";
      };
    } catch (err) {}

    clearInterval(checkExistL);
  }
}, 0);
// get handle of target element
var targetNode = document.querySelector("#showcase-example-1");

const config = { attributes: true, childList: true, subtree: true };

// Callback function to execute when mutations are observed
const callback = (mutationList, observer) => {
  for (var mutation of mutationList) {
    if (mutation.type === "childList") {
      //console.log('A child node has been added or removed.');
      mutationList = document.querySelector("#showcase-example-1");
      var checkExistL = setInterval(function () {
        if (
          document.body.contains(
            document.querySelector("#showcase-example-1 img")
          )
        ) {
          try {
            // create references to the modal...
            var modal = document.getElementById("myModal");
            // to all images -- note I'm using a class!
            var images = document.querySelectorAll("#showcase-example-1 img");
            // deleting filter

            // and the caption in the modal
            var captionText = document.getElementById("caption");

            // Go through all of the images with our custom class
            for (var i = 0; i < images.length; i++) {
              var img = images[i];
              // and attach our click listener for this image.
              img.onclick = function (evt) {
                //console.log(evt);
                imageHolder = document.getElementById("img01");
                modalImg = document.createElement("img");
                modalImg.setAttribute("class", "img-modal-content");
                modalImg.setAttribute("id", "img01");
                modalImg.setAttribute("width", "600");
                modalImg.setAttribute("height", "600");
                imageHolder.replaceWith(modalImg);
                imageHolder.remove();
                modal.style.display = "block";
                modalImg.src = this.src.replace("?w=100&h=100", "");
                modalImg.alt = this.alt.replace("قیمت ", "");
                modalImg.title = this.title;
                modalImg.loading = "eager";
                captionText.innerHTML = this.alt;
              };
            }

            var span = document.querySelector("#myModal > span");

            span.onclick = function () {
              modal.style.display = "none";
            };
          } catch (err) {}

          clearInterval(checkExistL);
        }
      }, 0);
    }
  }
};
// Create an observer instance linked to the callback function
const observer = new MutationObserver(callback);

// Start observing the target node for configured mutations
document.addEventListener("DOMContentLoaded", function () {
  observer.observe(targetNode, config);
});
