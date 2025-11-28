    let slideIndex = 0;
    const slides = document.getElementsByClassName("slide");
    const dots = document.getElementsByClassName("dot");
    const currentArtistName = document.getElementById('currentArtistName');
    const slideArtists = Array.from(slides).map(slide => slide.querySelector('.slide-artist-name').textContent);

    function showSlides() {
      let i;
      for (i = 0; i < slides.length; i++) {
        slides [i].style.display = "none";
      }
      slideIndex++;
      if (slideIndex > slides.length) {slideIndex = 1}
      for (i = 0; i < dots.length; i++) {
        dots [i].className = dots [i].className.replace(" active", "");
      }
      slides [slideIndex-1].style.display = "block";
      dots [slideIndex-1].className += " active";
      currentArtistName.textContent = slideArtists[slideIndex-1]; 
      
    }

    function plusSlides(n) {
      slideIndex += n;
      showManualSlides(slideIndex);
    }

    function currentSlide(n) {
      slideIndex = n;
      showManualSlides(slideIndex);
    }

    function showManualSlides(n) {
      let i;
      if (n > slides.length) {slideIndex = 1}
      if (n < 1) {slideIndex = slides.length}
      for (i = 0; i < slides.length; i++) {
        slides [i].style.display = "none";
      }
      for (i = 0; i < dots.length; i++) {
        dots [i].className = dots [i].className.replace(" active", "");
      }
      slides [slideIndex-1].style.display = "block";
      dots [slideIndex-1].className += " active";
      currentArtistName.textContent = slideArtists[slideIndex-1];
    }