const IMAGES = [
  {
    url: "photo-1426604966848-d7adac402bff.avif",
    title: "Mountain Valley",
    desc: "A peaceful mountain valley with tall trees and rocky cliffs during sunset."
  },
  {
    url: "matthew-smith-Rfflri94rs8-unsplash.jpg",
    title: "Green Forest",
    desc: "A dense green forest with fresh leaves creating a calm and refreshing environment."
  },
  {
    url: "photo-1523712999610-f77fbcfc3843.avif",
    title: "Autumn Forest",
    desc: "Beautiful autumn season with golden leaves and sunlight passing through trees."
  },
  {
    url: "photo-1421789665209-c9b2a435e3dc.avif",
    title: "Nature Green",
    desc: "Lush green plants glowing in natural light giving a peaceful vibe."
  },
  {
    url: "premium_photo-1673603988651-99f79e4ae7d3.avif",
    title: "Sunset Sky",
    desc: "Colorful sunset sky with mountains creating a stunning natural view."
  },
  {
    url: "photo-1506260408121-e353d10b87c7.avif",
    title: "Mountain Hills",
    desc: "Rolling green hills with fresh air and scenic beauty."
  },
  {
    url: "photo-1501854140801-50d01698950b.avif",
    title: "Nature Landscape",
    desc: "A wide landscape view of nature with mountains, trees, and open sky."
  }
];
     let currentIndex = 0;

function showCurrentIndexImage() {
    const imgElement = document.getElementById("main-image");
    const titleElement = document.getElementById("title");
    const descElement = document.getElementById("description");
    imgElement.src = IMAGES[currentIndex].url;
    titleElement.innerText = IMAGES[currentIndex].title;
    descElement.innerText = IMAGES[currentIndex].desc;
}
     


function slideLeft() {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = IMAGES.length - 1;
    }
    showCurrentIndexImage();
}

function slideRight() {
    if (currentIndex < IMAGES.length - 1) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }
    showCurrentIndexImage();
}

function showImage(index) {
  currentIndex = index;
  showCurrentIndexImage();
}
 
function createGallaryPreview() {
  const gallaryPreviewContainer =  document.getElementById("gallary-preview");

  gallaryPreviewContainer.innerHTML = "";
  for(let i = 0; i<IMAGES.length; i++) {
    gallaryPreviewContainer.innerHTML +=   `<img src='${IMAGES[i].url}' class ='preview-img'
    onclick='showImage(${i})'/>`;
    
  }
    
}
createGallaryPreview();
showCurrentIndexImage();
 
    