// Write your code below:
//Selecting first div from all divs
const div = document.querySelectorAll('div');
const firstDiv = div[0];

// creating h3 element and also giving text to it
const subHeading = document.createElement('h3');
const subHeadingText = document.createTextNode("Buy high quality organic fruits online");

//appending textNode child to SubHeading parentElement
subHeading.appendChild(subHeadingText);
firstDiv.appendChild(subHeading);

//Changing subHeading font Style to 'italic
subHeading.style.fontStyle = 'italic';


//selecting second div
const secondDiv = div[1];

//getting the unordered list element to insert para element before it
const fruits = document.querySelector('.fruits');

//creating paragraph element and inserting text to it and then appending that text to paragraph element
const para = document.createElement('p');
const paraText = document.createTextNode("Total fruits: 4")
para.appendChild(paraText);

//inserting para element before unordered list
secondDiv.insertBefore(para, fruits);

//setting an id to paragraph element
para.id = "fruits-total";