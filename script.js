document.querySelector('.contact-form form').addEventListener('submit', function(e) {
    e.preventDefault();  
    alert("Hvala na vašoj porudžbini! Bićemo u kontaktu uskoro.");
});

document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

const reviewArticles = document.querySelectorAll('.recenzije .article');
reviewArticles.forEach(function(article) {
    article.querySelector('a').addEventListener('click', function(e) {
        e.preventDefault();
        const fullReview = article.querySelector('.full-review');
        fullReview.style.display = (fullReview.style.display === 'none' || fullReview.style.display === '') ? 'block' : 'none';
    });
});
