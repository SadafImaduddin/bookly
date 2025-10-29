
const searchInput = document.querySelector('.search');
const books = document.querySelectorAll('.books');

searchInput.addEventListener('keyup', function(event){
    const word = event.target.value.toLowerCase();

    books.forEach(function(item){
        item.querySelector('p').textContent.toLowerCase().includes(word) ? (item.style.display ='block') : (item.style.display = 'none'); 
    })
})