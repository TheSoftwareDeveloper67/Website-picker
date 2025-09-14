const items = document.querySelectorAll("li");
let index = 0; // start at the first item

// highlight the first item
items[index].classList.add("selected");

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown") {
    // remove arrow from current
    items[index].classList.remove("selected");

    // move to next (wrap around at the end)
    if (index === items.length - 1) {
      index = 0;
    } else {
      index++;
    } 

    // add arrow to new item
    items[index].classList.add("selected");
  }
  if (event.key === "ArrowRight") {
    items[index].classList.remove("selected");

    // move to next (wrap around at the end)
    if (index === items.length - 1) {
      index = 0;
    } else {
      index++;
    } 

    // add arrow to new item
    items[index].classList.add("selected"); 
  
  
  }  
  if (event.key === "ArrowUp") {
    items[index].classList.remove("selected");

    // move up (wrap around at the start)
    if (index === 0) {
      index = items.length - 1;
    } else {
      index--;
    }

    items[index].classList.add("selected");
  }
  if (event.key === "ArrowLeft") {
    items[index].classList.remove("selected");

    // move up (wrap around at the start)
    if (index === 0) {
      index = items.length - 1;
    } else {
      index--;
    }

    items[index].classList.add("selected");   
  
  
  }
  if (event.key === "Enter") {
   const selectedItem = items[index];
   window.location.href = selectedItem.className;
  }
});
function down() {
   items[index].classList.remove("selected");

    // move to next (wrap around at the end)
    if (index === items.length - 1) {
      index = 0;
    } else {
      index++;
    } 

    // add arrow to new item
    items[index].classList.add("selected");
}
function up() {
  items[index].classList.remove("selected");

    // move up (wrap around at the start)
    if (index === 0) {
      index = items.length - 1;
    } else {
      index--;
    }

    items[index].classList.add("selected");
}
function enter() {
   const selectedItem = items[index];
   window.location.href = selectedItem.className;
}