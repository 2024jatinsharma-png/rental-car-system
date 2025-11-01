// --- Utility Functions ---
function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function setData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// --- Car Management ---
const carForm = document.getElementById("carForm");
const carTable = document.getElementById("carTable");

if (carForm) {
  carForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("carName").value.trim();
    const model = document.getElementById("carModel").value.trim();
    const rent = parseFloat(document.getElementById("carRent").value);
    const cars = getData("cars");
    cars.push({ id: Date.now(), name, model, rent, status: "Available" });
    setData("cars", cars);
    carForm.reset();
    displayCars();
  });
}

function displayCars() {
  if (!carTable) return;
  const cars = getData("cars");
  let html = `
    <tr><th>Name</th><th>Model</th><th>Rent/Day</th><th>Status</th></tr>`;
  cars.forEach(c => {
    html += `<tr><td>${c.name}</td><td>${c.model}</td><td>${c.rent}</td><td>${c.status}</td></tr>`;
  });
  carTable.innerHTML = html;
}
displayCars();

// --- Customer Management ---
const customerForm = document.getElementById("customerForm");
const customerTable = document.getElementById("customerTable");

if (customerForm) {
  customerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const customers = getData("customers");
    customers.push({ id: Date.now(), name, phone });
    setData("customers", customers);
    customerForm.reset();
    displayCustomers();
  });
}

function displayCustomers() {
  if (!customerTable) return;
  const customers = getData("customers");
  let html = `<tr><th>Name</th><th>Phone</th></tr>`;
  customers.forEach(c => {
    html += `<tr><td>${c.name}</td><td>${c.phone}</td></tr>`;
  });
  customerTable.innerHTML = html;
}
displayCustomers();

// --- Rental Management ---
const rentalForm = document.getElementById("rentalForm");
const rentalTable = document.getElementById("rentalTable");

if (rentalForm) {
  const carSelect = document.getElementById("selectCar");
  const custSelect = document.getElementById("selectCustomer");

  function populateDropdowns() {
    const cars = getData("cars").filter(c => c.status === "Available");
    const customers = getData("customers");

    carSelect.innerHTML = "<option value=''>Select Car</option>";
    custSelect.innerHTML = "<option value=''>Select Customer</option>";

    cars.forEach(c => {
      carSelect.innerHTML += `<option value="${c.id}">${c.name} (${c.model})</option>`;
    });

    customers.forEach(c => {
      custSelect.innerHTML += `<option value="${c.id}">${c.name}</option>`;
    });
  }

  populateDropdowns();

  rentalForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const carId = parseInt(carSelect.value);
    const custId = parseInt(custSelect.value);
    const startDate = new Date(document.getElementById("startDate").value);
    const endDate = new Date(document.getElementById("endDate").value);
    const days = (endDate - startDate) / (1000 * 60 * 60 * 24);

    if (days <= 0) return alert("Invalid rental period.");

    const cars = getData("cars");
    const car = cars.find(c => c.id === carId);
    const total = days * car.rent;

    const rentals = getData("rentals");
    rentals.push({
      id: Date.now(),
      carId,
      custId,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      total
    });
    setData("rentals", rentals);

    car.status = "Rented";
    setData("cars", cars);

    alert("Car booked successfully!");
    populateDropdowns();
    displayRentals();
  });
}

function displayRentals() {
  if (!rentalTable) return;
  const rentals = getData("rentals");
  const cars = getData("cars");
  const customers = getData("customers");

  let html = `<tr><th>Car</th><th>Customer</th><th>Start</th><th>End</th><th>Total Rent</th></tr>`;
  rentals.forEach(r => {
    const car = cars.find(c => c.id === r.carId);
    const cust = customers.find(c => c.id === r.custId);
    html += `<tr>
      <td>${car ? car.name : 'Deleted'}</td>
      <td>${cust ? cust.name : 'Deleted'}</td>
      <td>${r.startDate}</td>
      <td>${r.endDate}</td>
      <td>${r.total}</td>
    </tr>`;
  });
  rentalTable.innerHTML = html;
}
displayRentals();
