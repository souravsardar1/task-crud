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

const API_URL = "https://task-crud-zcor.onrender.com/items";

async function fetchItems() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const items = await response.json();

        itemList.innerHTML = '';

        items.forEach(function (item) {
            const li = document.createElement('li');

            li.textContent = item.name;

            li.style.display = 'flex';
            li.style.justifyContent = 'space-between';
            li.style.alignItems = 'center';


            const div = document.createElement('div');
            div.style.display = 'flex';
            div.style.gap = '10px';

            li.appendChild(div);




            const updeteButton = document.createElement('button');
            updeteButton.textContent = 'Update';

            div.appendChild(updeteButton);

            updeteButton.addEventListener('click', function () {
                updateItem(item.id, item.name);
            });

            div.appendChild(updeteButton);
            //add delete button
            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';

            deleteButton.addEventListener('click', function () {
                deleteItem(item.id);
            });

            div.appendChild(deleteButton);
            itemList.appendChild(li);
        });

    } catch (error) {
        console.error('Error fetching items:', error);

        itemList.innerHTML = '<li>Error loading items</li>';
    }



}


//update function
async function updateItem(id, currentName) {
    const newName = prompt("Update name:", currentName);

    if (newName === null || newName.trim() === "") {
        return; // User cancelled or entered an empty name
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name: newName })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        await fetchItems();
    } catch (error) {
        console.error('Error updating item:', error);
        alert("Error updating item. Please try again.");
    }
}



//delete funcion
async function deleteItem(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        await fetchItems();
    } catch (error) {
        console.error('Error deleting item:', error);
        alert("Error deleting item. Please try again.");
    }
}
//Post item

itemForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const name = itemInput.value.trim();

    if (!name) {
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