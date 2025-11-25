// Global variables to store the placeholder image details
let originalImgSrc;
let originalImgAlt;

// STEP 8 & 9: Initialize the gallery and add tabindex
function initGallery() {
    // Get the initial placeholder image details
    let mainImage = document.getElementById('display-img');
    originalImgSrc = mainImage.src;
    originalImgAlt = mainImage.alt;

    console.log("Gallery Initialized. Adding keyboard focus now.");
    addTabIndexToImages();
}

// Function to handle onmouseover and onfocus (STEP 6)
function displayImage(element) {
    // STEP 9.a: Add a console.log message
    console.log("Image displayed by:", element.id, "Tabindex:", element.getAttribute('tabindex'));

    let mainImage = document.getElementById('display-img');
    
    // Swap the large image source and alt text
    mainImage.src = element.src;
    mainImage.alt = element.alt; 
}

// Function to handle onmouseleave and onblur (STEP 6)
function resetImage() {
    let mainImage = document.getElementById('display-img');
    
    // Restore the original placeholder image details
    mainImage.src = originalImgSrc;
    mainImage.alt = originalImgAlt;
}

// STEP 9: New function for adding the tabfocus attribute
function addTabIndexToImages() {
    // Select all the images in the thumbnail-gallery div
    let thumbnails = document.querySelectorAll('#thumbnail-gallery img');

    // STEP 9.b: Write a for loop to loop through each image
    for (let i = 0; i < thumbnails.length; i++) {
        let image = thumbnails[i];
        
        // STEP 9.c: Add the tabindex attribute
        // tabindex="0" makes it focusable and accessible by keyboard (Tab key)
        image.setAttribute('tabindex', '0'); 
    }
}