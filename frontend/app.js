const API_URL = "http://localhost:3000";

async function checkApiHealth() {
  const status = document.getElementById("api-status");

  try {
    const response = await fetch(`${API_URL}/health`);
    const data = await response.json();
    status.innerText = data.status;
  } catch (error) {
    status.innerText = "API not reachable";
  }
}

async function loadWines() {
  const wineList = document.getElementById("wine-list");

  try {
    const response = await fetch(`${API_URL}/api/wines`);
    const wines = await response.json();

    wineList.innerHTML = wines.map(wine => `
      <div class="wine-card">
        <h3>${wine.name}</h3>
        <p><strong>ID:</strong> ${wine.id}</p>
        <p><strong>Type:</strong> ${wine.type}</p>
        <p><strong>Region:</strong> ${wine.region}</p>
        <p><strong>Price:</strong> ${wine.price} GEL</p>
      </div>
    `).join("");
  } catch (error) {
    wineList.innerHTML = "<p>Could not load wines from API.</p>";
  }
}

async function createOrder() {
  const customerName = document.getElementById("customer-name").value;
  const wineId = Number(document.getElementById("wine-id").value);
  const result = document.getElementById("order-result");

  try {
    const response = await fetch(`${API_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        customerName,
        wineId
      })
    });

    const data = await response.json();

    if (!response.ok) {
      result.innerText = data.error || "Order failed";
      return;
    }

    result.innerText = `Order created with ID: ${data.order.id}`;
  } catch (error) {
    result.innerText = "Could not create order.";
  }
}

checkApiHealth();
loadWines();
