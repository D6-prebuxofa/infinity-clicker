let count = 0;

document.getElementById("infinity-btn").addEventListener("click", () => {
    count++;
    document.getElementById("count").textContent = count;
});

