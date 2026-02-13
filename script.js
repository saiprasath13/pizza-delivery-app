function updateTotal() {
    let size = parseInt(document.getElementById("size").value);
    let toppings = document.querySelectorAll("input[type='checkbox']:checked");

    let total = size;

    toppings.forEach(item => {
        total += parseInt(item.value);
    });

    document.getElementById("total").textContent = total;
}

function placeOrder() {
    let total = document.getElementById("total").textContent;
    document.getElementById("message").textContent =
        "Order placed successfully! Total: ₹" + total;
}
