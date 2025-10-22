// Step 1: Get HTML elements
let inputBox = document.querySelector("input");  
let addButton = document.querySelector("button"); 
let taskList = document.getElementById("tasklist"); 

// Step 2: Add event when button is clicked
addButton.addEventListener("click", function() {
    
    let taskText = inputBox.value.trim(); // trim removes extra spaces

    // Step 3: Check if input is empty
    if(taskText === "") {
        alert("Please write something!"); 
        return;
    }

    // Step 4: Create a new list item (li)
    let listItem = document.createElement("li");

    // Step 5: Create a text span to hold task text
    let taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    // Step 6: Create a delete button ❌
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("delete-btn"); // for styling later

    // Step 7: Add both (text + delete button) inside li
    listItem.appendChild(taskSpan);
    listItem.appendChild(deleteBtn);

    // Step 8: Add the li to the list (ul)
    taskList.appendChild(listItem);

    // Step 9: Clear the input box
    inputBox.value = "";

    // Step 10: Add delete functionality
    deleteBtn.addEventListener("click", function() {
        // adds a small fade-out effect before removing
        listItem.style.transition = "0.3s";
        listItem.style.opacity = "0";
        setTimeout(() => listItem.remove(), 300); 
    });
});

