// ١. دەستنیشانکردنی خانەی گەڕان و کارتەکان
const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.card');

// ٢. گوێگرتن لە هەر پیتێک کە دەنووسرێت (input event)
searchInput.addEventListener('input', function() {
    const filter = searchInput.value.toLowerCase(); // گۆڕینی نووسینەکە بۆ پیتی بچووک بۆ گەڕانی وردتر

    cards.forEach(card => {
        // وەرگرتنی ناوی خواردنەکە لەناو تاگی h3
        const foodName = card.querySelector('h3').innerText.toLowerCase();

        // ئەگەر ناوی خواردنەکە پیتەکانی گەڕانەکەی تێدا بوو
        if (foodName.includes(filter)) {
            card.style.display = "block"; // نیشانی بدە
        } else {
            card.style.display = "none";  // ونی بکە
        }
    });
});
// ١. دۆزینەوەی توخمەکان
const modal = document.getElementById("myModal");
const modalImg = document.getElementById("img01");
const captionText = document.getElementById("caption");
const closeBtn = document.getElementsByClassName("close")[0];

// ٢. دۆزینەوەی هەموو وێنەکانی ناو مینۆکە
const images = document.querySelectorAll(".card-img");

// ٣. دروستکردنی لووپ بۆ ئەوەی هەر وێنەیەک کلیکی لێکرا، پۆپ-ئەپەکە کار بکات
images.forEach(img => {
  img.onclick = function() {
    modal.style.display = "block"; // پۆپ-ئەپەکە نیشان بدە
    modalImg.src = this.src;       // سەرچاوەی وێنە گەورەکە بکە بە هەمان وێنەی کلیک لێکراو
    captionText.innerHTML = this.alt; // ناوی خواردنەکە وەک نووسین نیشان بدە
  }
});

// ٤. داخستنی پۆپ-ئەپەکە کاتێک کلیک لە (X) دەکرێت
closeBtn.onclick = function() {
  modal.style.display = "none";
}

// ٥. داخستنی پۆپ-ئەپەکە ئەگەر کلیک لە دەرەوەی وێنەکە کرا
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}