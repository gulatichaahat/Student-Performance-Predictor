console.log("Script loaded");

// =============================
// FORM SUBMISSION (ADD PRODUCT)
// =============================
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("productForm");

    if (form) {
        form.addEventListener("submit", async function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value;
            const temperature = parseFloat(document.getElementById("temperature").value);
            const humidity = parseFloat(document.getElementById("humidity").value);
            const days = parseFloat(document.getElementById("days").value);

            let risk = "Low";

            if (temperature > 8 || humidity > 75 || days > 5) {
                risk = "High";
            }
            else if (temperature > 5 || humidity > 65 || days > 3) {
                risk = "Medium";
            }

            console.log("Calculated Risk:", risk);

            try {

                const response = await fetch("http://localhost:3000/add-product", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        temperature,
                        humidity,
                        days,
                        risk
                    })
                });

                const data = await response.json();

                alert(data.message);

                form.reset();

            } catch (error) {
                console.error(error);
            }

        });
    }

    // =============================
    // LOAD PRODUCTS IF DASHBOARD
    // =============================
    if (document.getElementById("productTable")) {
        loadProducts();
    }

});

// =============================
// LOAD PRODUCTS IN DASHBOARD
// =============================
async function loadProducts() {

    try {

        const response = await fetch("http://localhost:3000/products");
        const products = await response.json();

        const tableBody = document.getElementById("productTable");
        const alertBox = document.getElementById("alertBox");

        tableBody.innerHTML = "";

        let highRiskProducts = [];

        products.forEach(product => {

            let riskColor = "green";

            if (product.risk === "Medium") riskColor = "orange";
            if (product.risk === "High") {
                riskColor = "red";
                highRiskProducts.push(product.name);
            }

            tableBody.innerHTML += `
            <tr>
                <td>${product.name}</td>
                <td>${product.temperature}</td>
                <td>${product.humidity}</td>
                <td>${product.days}</td>
                <td style="color:${riskColor}; font-weight:bold;">
                    ${product.risk}
                </td>
                <td>
                    <button onclick="deleteProduct('${product._id}')">
                        Delete
                    </button>
                </td>
            </tr>
            `;
        });
        // =============================
// 📊 SAFE CHART CODE
// =============================

const chartCanvas = document.getElementById('riskChart');

if (chartCanvas) {

    let low = 0, medium = 0, high = 0;

    products.forEach(p => {
        if (p.risk === "Low") low++;
        else if (p.risk === "Medium") medium++;
        else if (p.risk === "High") high++;
    });

    const ctx = chartCanvas.getContext('2d');

    if (window.riskChartInstance) {
        window.riskChartInstance.destroy();
    }

    window.riskChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Low', 'Medium', 'High'],
            datasets: [{
                label: 'Number of Products',
                data: [low, medium, high],
                backgroundColor: ['green', 'orange', 'red']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

        if (alertBox) {
            if (highRiskProducts.length > 0) {
                alertBox.style.display = "block";
                alertBox.innerHTML =
                    "⚠ High spoilage risk detected for: " +
                    highRiskProducts.join(", ");
            } else {
                alertBox.style.display = "none";
            }
        }

    } catch (error) {
        console.error("Error loading products:", error);
    }
}

// =============================
// DELETE PRODUCT
// =============================
async function deleteProduct(id) {

    if (!confirm("Are you sure you want to delete this product?")) return;

    try {

        const response = await fetch(`http://localhost:3000/delete-product/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        alert(data.message);

        loadProducts();

    } catch (error) {
        console.error(error);
    }
}

// =============================
// LOGIN FUNCTION
// =============================
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;

            // Simple hardcoded login
            if (username === "admin" && password === "1234") {
                alert("Login Successful!");

                // ✅ Save login status
                localStorage.setItem("loggedIn", "true");

                // ✅ Redirect to dashboard
                window.location.href = "dashboard.html";
            }
               
            else {
                alert("Invalid Credentials");
            }
        });
    }

});