// Step 1: Get the HTML elements
let form = document.getElementById("myForm");
let tableBody = document.getElementById("tableBody");

// Step 2: Load saved data from LocalStorage
let savedData = localStorage.getItem("myList");
let peopleList = [];

if (savedData !== null) {
    peopleList = JSON.parse(savedData);
}

// Show the list when the page loads
showTable(peopleList);


// Step 3: Listen for when the user clicks Submit
form.addEventListener("submit", function(event) {
    event.preventDefault(); // Stop the page from reloading

    // Get what the user typed in the boxes
    let name = document.getElementById("nameInput").value;
    let email = document.getElementById("emailInput").value;
    let phone = document.getElementById("phoneInput").value;
    let country = document.getElementById("countryInput").value;
    let type = document.getElementById("typeInput").value;

    // Find out which gender radio button is checked
    let gender = "";
    let radios = document.getElementsByName("gender");
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked === true) {
            gender = radios[i].value;
        }
    }

    // Step 4: Save the data (Browser already checked for mistakes)
    let person = {
            id: Date.now(), // Create a random number for the ID
            name: name,
            type: type,
            country: country
        };

        peopleList.push(person); // Add to list
        localStorage.setItem("myList", JSON.stringify(peopleList)); // Save memory

        document.getElementById("successText").classList.remove("hide"); // Show success
        form.reset(); // Clear the form boxes
        showTable(peopleList); // Update table

        // Hide success message after 3 seconds
        setTimeout(function() {
            document.getElementById("successText").classList.add("hide");
        }, 3000);
});

// Step 6: Show data in the table
function showTable(list) {
    tableBody.innerHTML = ""; // Clear table first

    for (let i = 0; i < list.length; i++) {
        let person = list[i];
        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${person.name}</td>
            <td>${person.type}</td>
            <td>${person.country}</td>
            <td><button class="red-button" onclick="deletePerson(${person.id})">Delete</button></td>
        `;
        tableBody.appendChild(row); // Add the row
    }
}


// Step 7: Delete a person
function deletePerson(personId) {
    if (confirm("Delete this person?")) {
        
        // Find the person and remove them
        for (let i = 0; i < peopleList.length; i++) {
            if (peopleList[i].id === personId) {
                peopleList.splice(i, 1); // splice removes 1 item at position 'i'
                break; // Stop searching
            }
        }
        
        localStorage.setItem("myList", JSON.stringify(peopleList)); // Save
        showTable(peopleList); // Update table
    }
}


// Step 8: Search function
document.getElementById("searchBox").addEventListener("keyup", function() {
    let searchWord = this.value.toLowerCase();
    let results = [];

    // Find names that match the search word
    for (let i = 0; i < peopleList.length; i++) {
        if (peopleList[i].name.toLowerCase().includes(searchWord)) {
            results.push(peopleList[i]);
        }
    }
    
    showTable(results); // Show only results
});
