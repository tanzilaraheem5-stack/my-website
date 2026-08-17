
var products = [];
var cart = JSON.parse(localStorage.getItem("cart")) || [];

/* Visitor */
var visitors = localStorage.getItem("visitors");

if (visitors == null) {
    visitors = 1;
} else {
    visitors = Number(visitors) + 1;
}

localStorage.setItem("visitors", visitors);
$("#visitorCount").text("Visitors: " + visitors);

/* Cart count */
function cartCount() {
    var number = 0;

    for (var i = 0; i < cart.length; i++) {
        number = number + cart[i].quantity;
    }

    $("#cartCount").text(number);
}

cartCount();

/* Products */
$.getJSON("products.json", function(data) {

    products = data;

    showProducts(products);

    if ($("#dataStatus").length > 0) {
        $("#dataStatus").text(products.length + " products loaded from products.json");
    }

    if ($("#searchResults").length > 0) {
        showSearch(products);
    }

});

/* Show products */
function showProducts(data) {

    $("#productList").html("");

    for (var i = 0; i < data.length; i++) {

        $("#productList").append(
            "<div class='col-md-6 col-lg-4'>" +
            "<div class='product-card'>" +
            "<img src='" + data[i].image + "' class='product-image'>" +
            "<div class='product-info'>" +
            "<span class='badge badge-blue'>" + data[i].category + "</span>" +
            "<h5 class='mt-2'>" + data[i].name + "</h5>" +
            "<p class='small-muted'>" + data[i].description + "</p>" +
            "<p class='price'>Rs. " + data[i].price + "</p>" +
            "<p class='small-muted'>" + data[i].condition + " | Stock: " + data[i].stock + "</p>" +
            "<button class='main-btn w-100' onclick='addProduct(" + data[i].id + ")'>Add to Cart</button>" +
            "</div></div></div>"
        );

    }
}

/* Add product */
function addProduct(id) {

    for (var i = 0; i < products.length; i++) {

        if (products[i].id == id) {

            cart.push({
                id: products[i].id,
                name: products[i].name,
                price: products[i].price,
                quantity: 1
            });

            break;
        }
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    cartCount();

    alert("Product added to cart");
}

/* Product filter */
$(".filter-btn").click(function() {

    var type = $(this).data("filter");

    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    if (type == "All") {

        showProducts(products);

    } else {

        var newProducts = [];

        for (var i = 0; i < products.length; i++) {

            if (products[i].category == type) {
                newProducts.push(products[i]);
            }
        }

        showProducts(newProducts);
    }
});

/* Search */
$("#searchInput").keyup(function() {

    var word = $("#searchInput").val().toLowerCase();
    var result = [];

    for (var i = 0; i < products.length; i++) {

        if (
            products[i].name.toLowerCase().indexOf(word) >= 0 ||
            products[i].category.toLowerCase().indexOf(word) >= 0
        ) {
            result.push(products[i]);
        }
    }

    showSearch(result);
});

function showSearch(data) {

    $("#searchResults").html("");

    for (var i = 0; i < data.length; i++) {

        $("#searchResults").append(
            "<div class='col-md-6 col-lg-4'>" +
            "<div class='product-card'>" +
            "<img src='" + data[i].image + "' class='product-image'>" +
            "<div class='product-info'>" +
            "<span class='badge badge-blue'>" + data[i].category + "</span>" +
            "<h5 class='mt-2'>" + data[i].name + "</h5>" +
            "<p class='small-muted'>" + data[i].description + "</p>" +
            "<p class='price'>Rs. " + data[i].price + "</p>" +
            "<button class='main-btn w-100' onclick='addProduct(" + data[i].id + ")'>Add to Cart</button>" +
            "</div></div></div>"
        );
    }
}

/* Welcome message */
$("#welcomeBtn").click(function() {

    var name = $("#firstName").val();

    if (name == "") {
        $("#welcomeMessage").text("Please enter your name.");
    } else {
        $("#welcomeMessage").text("Welcome " + name);
    }
});

/* Checkout */
function showCart() {

    $("#cartArea").html("");

    var total = 0;

    if (cart.length == 0) {
        $("#cartArea").html("<div class='empty-cart'><h5>Your cart is empty.</h5></div>");
        $("#summaryItems").text(0);
        $("#summaryTotal").text("Rs. 0");
        return;
    }

    for (var i = 0; i < cart.length; i++) {

        total = total + cart[i].price * cart[i].quantity;

        $("#cartArea").append(
            "<div class='p-3 border-bottom'>" +
            "<b>" + cart[i].name + "</b>" +
            "<br>Rs. " + cart[i].price +
            " × " + cart[i].quantity +
            "</div>"
        );
    }

    $("#summaryItems").text(cart.length);
    $("#summaryTotal").text("Rs. " + total);
}

if ($("#cartArea").length > 0) {
    showCart();
}

$("#placeOrderBtn").click(function() {

    if (cart.length == 0) {
        alert("Your cart is empty.");
    } else {
        alert("Order prepared successfully.");
    }
});

/* Feedback */
$("#feedbackForm").submit(function(e) {

    e.preventDefault();

    var name = $("#feedbackName").val();

    $("#feedbackMessage").text(
        "Thank you " + name + " for your feedback."
    );

});

/* Date and time */
function showTime() {

    var date = new Date();

    $("#tickerText").text(
        "Date: " + date.toLocaleDateString() +
        " | Time: " + date.toLocaleTimeString() +
        " | Location: Karachi, Pakistan"
    );
}

showTime();
setInterval(showTime, 1000);
