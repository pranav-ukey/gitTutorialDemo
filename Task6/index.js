const form = document.querySelector('form');
const fruits = document.querySelector('.fruits');

const existingList = fruits.querySelectorAll('li');
existingList.forEach(function (li) {
    const editBtn = document.createElement('button')
    editBtn.className = 'edit-btn';
    editBtn.textContent = "Edit";
    li.append(editBtn)
})

form.addEventListener('submit', function (event) {
    event.preventDefault();
    const fruitsToAdd = document.getElementById('fruit-to-add')

    const newLi = document.createElement('li');
    newLi.className = "fruit";
    newLi.innerHTML = fruitsToAdd.value + '<button class="delete-btn">x</button>' + '<button class="edit-btn">Edit</button>';

    fruits.appendChild(newLi);
})

fruits.addEventListener('click', function(event) {
    if (event.target.classList.contains('delete-btn')) {
        const fruitToDelete = event.target.parentElement
        fruits.removeChild(fruitToDelete)
    }
})