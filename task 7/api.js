
  const input = document.querySelector("input[type='number']");
  const tbody = document.getElementById("tableBody");

  input.addEventListener("change", function () {
    const id = input.value.trim();
    if (id === "" || isNaN(id) || id < 0 || id > 9) {
      alert("Please enter a number between 0 and 9");
      return;
    }



    
    // Fetch data from API

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(response => response.json())
      .then(user => {
    
    
        // Create new table row
    
    
        const tr = document.createElement("tr");

        tr.innerHTML = `
          <td class="border border-gray-400 px-4 py-2 text-center">${user.id}</td>
          <td class="border border-gray-400 px-4 py-2">${user.email}</td>
          <td class="border border-gray-400 px-4 py-2">${user.name}</td>
          <td class="border border-gray-400 px-4 py-2">${user.address.street}, ${user.address.city}</td>
        `;

        tbody.appendChild(tr);
        input.value = ""; 
        // clear input
      
    })

      .catch(err => {
        console.error(err);
        alert("Error fetching data. Make sure the ID exists in the API.");
      });
  });
