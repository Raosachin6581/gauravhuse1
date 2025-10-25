const form = document.getElementById("houseForm");
const resultDiv = document.getElementById("result");
const progressContainer = document.getElementById("progressContainer");
const progressBar = document.getElementById("progressBar");
const historyTable = document.querySelector("#historyTable tbody");

form.addEventListener("submit", function(e){
  e.preventDefault();

  const area = parseInt(document.getElementById("area").value);
  const bedrooms = parseInt(document.getElementById("bedrooms").value);
  const bathrooms = parseInt(document.getElementById("bathrooms").value);

  // Reset
  progressBar.style.width = "0%";
  progressContainer.style.display = "block";
  resultDiv.innerHTML = "";

  let progress = 0;
  const interval = setInterval(() => {
    progress += 10;
    progressBar.style.width = progress + "%";

    if(progress >= 100){
      clearInterval(interval);
      progressContainer.style.display = "none";

      // Fake prediction
      let price = area * 1500 + bedrooms * 50000 + bathrooms * 30000;
      const randomFactor = Math.random() * 0.1; // ±10% variation
      price = price + price * (randomFactor - 0.05);
      const confidence = Math.round((0.9 + Math.random()*0.1) * 100);

      resultDiv.innerHTML = `💰 Predicted Price: ₹${Math.round(price).toLocaleString()} <br> ⚡ Confidence: ${confidence}%`;

      // Add to history
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${area}</td>
        <td>${bedrooms}</td>
        <td>${bathrooms}</td>
        <td>₹${Math.round(price).toLocaleString()}</td>
        <td>${confidence}%</td>
      `;
      historyTable.appendChild(row);
    }
  }, 100);
});
