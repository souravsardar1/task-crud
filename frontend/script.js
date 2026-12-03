// const itemList = document.getElementById('item-list');

// const items = [
//     "Item 1","Item 2","Item 3","Item 4","Item 5"
// ];

// items.forEach(function(item) {
//     const li = document.createElement('li');
//     li.textContent = item;
//     itemList.appendChild(li);
// });



const itemForm = document.getElementById('item-form');
const itemInput = document.getElementById('item-input');


const itemList = document.getElementById('item-list');

const API_URL = "http://localhost:5091/items";

async function fetchItems() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const items = await response.json();

        itemList.innerHTML = '';

        items.forEach(function(item) {
            const li = document.createElement('li');

            li.textContent = item.name;

            itemList.appendChild(li);
        });

    } catch (error) {
        console.error('Error fetching items:', error);

        itemList.innerHTML = '<li>Error loading items</li>';
    }


    
}

//Post item

    itemForm.addEventListener("submit", async function(event) {
        event.preventDefault();
        const name = itemInput.value.trim();

        if(!name) {
            alert("Please enter an item name.");
            return;
        }

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            itemInput.value = '';
            await fetchItems();
        } catch (error) {
            console.error('Error adding item:', error);
            alert("Error adding item. Please try again.");
        }
    });

fetchItems();