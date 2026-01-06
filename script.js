function calculateTip() {
    let billAmount = document.getElementById("bill").value;
    let tipPercent = document.getElementById("tip").value;

    if (billAmount === "" || tipPercent === "") {
        document.getElementById("result").innerText =
            "Please enter all values";
        return;
    }

    let tipAmount = (billAmount * tipPercent) / 100;
    let totalAmount = Number(billAmount) + tipAmount;

    document.getElementById("result").innerText =
        "Tip Amount: ₹" + tipAmount.toFixed(2) +
        " | Total Amount: ₹" + totalAmount.toFixed(2);
}