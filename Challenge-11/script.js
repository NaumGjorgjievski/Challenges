const images = [
  "img/image1.jpg",
  "img/image2.jpg",
  "img/image3.jpg",
  "img/image4.jpg",
];

const imageDisplay = document.getElementById("imageDisplay");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

function renderImage() {
  if (!images || images.length === 0) {
    imageDisplay.src = "";
    imageDisplay.alt = "No images to display";
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    return;
  }

  imageDisplay.src = images[currentIndex];
  imageDisplay.alt = `Image ${currentIndex + 1} of ${images.length}`;

  updateButtons();
}

function showNextImage() {
  if (currentIndex < images.length - 1) {
    currentIndex++;
    renderImage();
  }
}

function showPrevImage() {
  if (currentIndex > 0) {
    currentIndex--;
    renderImage();
  }
}

function updateButtons() {
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === images.length - 1;
  prevBtn.style.opacity = prevBtn.disabled ? "0.5" : "1";
  nextBtn.style.opacity = nextBtn.disabled ? "0.5" : "1";
}

prevBtn.addEventListener("click", showPrevImage);
nextBtn.addEventListener("click", showNextImage);

renderImage();
