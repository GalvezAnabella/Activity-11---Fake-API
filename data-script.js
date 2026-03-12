const apiURL = "https://jsonplaceholder.typicode.com/users";

async function loadData() {
    try {
        const response = await fetch(apiURL);
        const users = await response.json();
        const tableBody = document.getElementById('data-table');

        users.forEach(user => {
            // Splitting "Name" into First and Last for the table requirements
            const nameParts = user.name.split(' ');
            const firstName = nameParts[0];
            const lastName = nameParts.slice(1).join(' ');

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${firstName}</td>
                <td>${lastName}</td>
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td>${user.address.zipcode}</td>
                <td>${user.address.street}, ${user.address.suite}</td>
                <td>${user.address.geo.lat}</td>
                <td>${user.address.geo.lng}</td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Fetch error:", error);
    }
}

// Start the fetch when the page loads
window.onload = loadData;