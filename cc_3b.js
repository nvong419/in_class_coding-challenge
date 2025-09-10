//Nathan Vong
//U07506458

//Model Inventory
let inventory = [
    {sku: "SKU-C123", name: "Clownfish", price: 10.99, stock: 5},
    {sku: "SKU-D456", name: "Damselfish", price: 19.99, stock: 3},
    {sku: "SKU-A789", name: "Angelfish", price: 49.99, stock: 7},
    {sku: "SKU-G123", name: "Grouper", price: 99.99, stock: 2}
];

//Log Inventory
inventory.forEach(item => 
    console.log(`SKU: ${item.sku} | Name: ${item.name} | Price: ${item.price} | Stock: ${item.stock}`)
);

//Manage Inventory Changes
inventory.push({sku: "SKU-B456", name: "Betta", price: 14.99, stock: 4});
let removedItem = inventory.pop();
console.log(`Removed Item: SKU: ${removedItem.sku} | Name: ${removedItem.name} | Price: ${removedItem.price} | Stock: ${removedItem.stock}`);
inventory[1].price += 5;
console.log(`Updated Item: SKU: ${inventory[1].sku} | Name: ${inventory[1].name} | Price: ${inventory[1].price} | Stock: ${inventory[1].stock}`);
inventory[3].stock += 3;
console.log(`Updated Item: SKU: ${inventory[3].sku} | Name: ${inventory[3].name} | Price: ${inventory[3].price} | Stock: ${inventory[3].stock}`);

//Create and Process Orders
let orders = [
    {orderId: 1, items: [{sku:"SKU-D456", qty: 2}, {sku: "SKU-A789", qty: 1}]},
    {orderId: 2, items: [{sku:"SKU-C123", qty: 3}, {sku: "SKU-G123", qty: 1}]}
];

//Order function that takes one order as a parameter and returns the order total
function processOrder(order) {
    let orderTotal = 0;
    //find item in inventory by sku
    //console.log(order) - test output
    order.items.forEach(item => {
        let itemFound = inventory.find(i => i.sku === item.sku);
        //check if item is in stock
        if (itemFound.stock >= item.qty) {
            orderTotal += itemFound.price * item.qty;
            itemFound.stock -= item.qty;
        } else {
            console.log(`Insufficient stock for SKU: ${item.sku} | Name: ${itemFound.name} | Price: ${itemFound.price} | Stock: ${itemFound.stock}`);
        }
    })
    console.log(`Order Total: $${orderTotal.toFixed(2)}`);
}

processOrder(orders[0]);
processOrder(orders[1]);

//Reporting and Insights

//use .reduce() to calculate total inventory value
console.log(`Total Inventory Value: $${inventory.reduce((total, item) => total + item.price * item.stock, 0).toFixed(2)}`); //inventory.reduce
//use .filter() to create a list of low stock items
console.log(`Low Stock Items: ${inventory.filter(item => item.stock < 3).map(item => item.name).join(", ")}`);
//use .map() to create a price list
console.log(`Price List: ${inventory.map(item => `${item.name}: $${item.price}`).join(", ")}`);