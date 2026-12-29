const products = [
    { id: 1, name: "Laptop", price: 45000, stock: 5 },
    { id: 2, name: "Mouse", price: 500, stock: 10 },
    { id: 3, name: "Keyboard", price: 1500, stock: 8 },
    { id: 4, name: "Monitor", price: 12000, stock: 0 },
    { id: 5, name: "Headphones", price: 2000, stock: 6 }
];
const cart = [];
const originalProducts = products.map(p => ({ ...p }));

console.log("\nTASK 1");

console.log(products[0].name);
console.log(products.length + " products");

const outOfStock = products.find(p => p.stock === 0);
console.log("Out of stock:", outOfStock.name);

console.log("\nTASK 2");

for (const product of products) {
    console.log(`${product.name} - Rs.${product.price}`);
}



console.log("\nTASK 3");

const names = products.map(p => p.name);
console.log(JSON.stringify(names));



console.log("\nTASK 4");

const affordable = products.filter(p => p.price <= 2000);

for (const product of affordable) {
    console.log(`${product.name} - Rs.${product.price}`);
}


console.log("\nTASK 5");

function findProduct(id) {
    return products.find(p => p.id === id);
}

console.log(findProduct(3));

const result = findProduct(100);

if (result === undefined) {
    console.log("Product not found");
} else {
    console.log(result);
}

console.log("\nTASK 6");

const available = products.filter(p => p.stock > 0);

available.forEach(p => console.log(p.name));

console.log("\nTASK 7");

for (const { name, price } of products) {
    console.log(`${name} - Rs.${price}`);
}

const [first, second] = products;

console.log("First two products:", first.name, second.name);

console.log("\nTASK 8");

function addToCart(id) {
    const product = findProduct(id);

    if (product === undefined) {
        console.log("Product not found");
    }
    else if (product.stock === 0) {
        console.log("Out of stock");
    }
    else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price
        });

        product.stock--;

        console.log(product.name + " added to cart.");
    }
}

addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);

console.log("\nTASK 9");

function displayCart() {
    cart.forEach(({ name, price }, index) => {
        console.log(`${index + 1}. ${name} - Rs.${price}`);
    });
}

displayCart();

console.log("\nTASK 10");

function calculateTotal() {
    let total = 0;

    for (const item of cart) {
        total += item.price;
    }

    return total;
}

function generateBill() {
    const subtotal = calculateTotal();
    const discount = subtotal * 0.10;
    const finalTotal = subtotal - discount;

    console.log("Subtotal: Rs." + subtotal.toFixed(2));
    console.log("Discount (10%): Rs." + discount.toFixed(2));
    console.log("Final total: Rs." + finalTotal.toFixed(2));
}

generateBill();


console.log("\nTASK 11");

let inventory = originalProducts.map(p => ({ ...p }));

inventory.push({
    id: 6,
    name: "Charger",
    price: 700,
    stock: 12
});

console.log(inventory.length + " products");
console.log("Last product:", inventory[5].name);


console.log("\nTASK 12");

inventory = originalProducts.map(p => ({ ...p }));

const removed = inventory.pop();

console.log(removed.name + " removed");
console.log(inventory.length + " products remain");


console.log("\nTASK 13");

inventory = originalProducts.map(p => ({ ...p }));

inventory.unshift({
    id: 6,
    name: "Charger",
    price: 700,
    stock: 12
});

console.log("First product:", inventory[0].name);
console.log(inventory.length + " products");

console.log("\nTASK 14");

inventory = originalProducts.map(p => ({ ...p }));

const firstRemoved = inventory.shift();

console.log(firstRemoved.name + " removed");
console.log(inventory.length + " products remain");

console.log("\nTASK 15");

inventory = originalProducts.map(p => ({ ...p }));

const firstThree = inventory.slice(0, 3);

console.log(firstThree.map(p => p.name));
console.log("Original length:", inventory.length);

console.log("\nTASK 16");

inventory = originalProducts.map(p => ({ ...p }));

const deleted = inventory.splice(2, 1);

console.log(deleted[0].name + " removed");
console.log(inventory.length + " products remain");

console.log("\nTASK 17");

const mouse = originalProducts.find(p => p.id === 2);

for (const key in mouse) {
    console.log(key + ":", mouse[key]);
}


console.log("\nTASK 18");

const discountedProducts = originalProducts.map(p => ({
    ...p,
    price: p.price * 0.9
}));

const discountedMouse = discountedProducts.find(p => p.id === 2);
const originalMouse = originalProducts.find(p => p.id === 2);

console.log("Mouse: Rs." + discountedMouse.price);
console.log("Original price: Rs." + originalMouse.price);


console.log("\nOBJECT MANIPULATION");

const mouseObject = { ...originalProducts[1] };

mouseObject.category = "Electronics";
console.log(mouseObject);

mouseObject.price = 550;
console.log(mouseObject);

delete mouseObject.category;
console.log(mouseObject);

console.log("\nFINAL CHECK");

console.log("Products:", products.length);
console.log("Cart items:", cart.length);
console.log("Mouse stock:", products[1].stock);
console.log("Keyboard stock:", products[2].stock);
console.log("Monitor stock:", products[3].stock);
