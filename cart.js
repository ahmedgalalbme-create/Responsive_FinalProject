var cart = JSON.parse(localStorage.getItem("cart")) || [];
var container = document.getElementById("cartProducts");

if (cart.length === 0) {
    container.innerHTML = "<h2 class='text-center text-xl text-gray-700 col-span-full'>Your cart is empty</h2>";
} else {
    cart.forEach(function (product, index) {
        var card = document.createElement("div");
        var title = document.createElement("h3");
        var price = document.createElement("h4");
        var img = document.createElement("img");
        var removeBtn = document.createElement("button");

        title.textContent = product.name;
        price.textContent = "$" + product.price;
        img.src = "images/" + product.photo;

        removeBtn.textContent = "Remove";
        removeBtn.onclick = function () {
            removeFromCart(index);
        };

        card.append(img, title, price, removeBtn);
        container.appendChild(card);


        card.classList.add(
            "bg-white",
            "p-5",
            "rounded-2xl",
            "shadow-lg",
            "flex",
            "flex-col",
            "items-center",
            "gap-4"
        );

        img.classList.add(
            "w-full",
            "h-48",
            "object-cover",
            "rounded-xl"
        );

        title.classList.add("text-lg", "font-semibold", "text-gray-800");
        price.classList.add("text-[#004E45]", "font-bold");

        removeBtn.classList.add(
            "mt-2",
            "px-4",
            "py-2",
            "bg-red-600",
            "text-white",
            "rounded-lg",
            "hover:bg-red-700"
        );
    });
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}
