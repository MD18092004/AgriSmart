async function postData(url, data) {
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    return response.json();
}

// ---------------- Crop Recommendation ----------------
async function recommendCrop() {
    const data = {
        nitrogen: document.getElementById("nitrogen").value,
        phosphorus: document.getElementById("phosphorus").value,
        potassium: document.getElementById("potassium").value,
        temperature: document.getElementById("temperature").value,
        humidity: document.getElementById("humidity").value,
        ph: document.getElementById("ph").value,
        rainfall: document.getElementById("rainfall").value
    };

    const result = await postData("/api/recommend-crop", data);

    const box = document.getElementById("cropResult");
    box.style.display = "block";

    if (result.success) {
        box.innerHTML = `
            <strong>🌾 Recommended Crop:</strong> ${result.crop_name} <br>
            <strong>Confidence:</strong> ${result.confidence}
        `;
    } else {
        box.innerHTML = `❌ Error: ${result.error}`;
    }
}

// ---------------- Price Forecast ----------------
async function forecastPrice() {
    const cropName = document.getElementById("cropName").value;

    const result = await postData("/api/forecast-price", {
        crop_name: cropName
    });

    const box = document.getElementById("priceResult");
    box.style.display = "block";

    if (result.success) {
        box.innerHTML = `
            <strong>📈 Price Forecast for ${cropName}</strong><br>
            Min: ${result.statistics.min} <br>
            Max: ${result.statistics.max} <br>
            Avg: ${result.statistics.avg}
        `;
    } else {
        box.innerHTML = `❌ Error: ${result.error}`;
    }
}
