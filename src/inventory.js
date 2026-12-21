export function restockProduct(stock, quantity){
    if (!Number.isInteger(quantity)|| quantity<=0){
        throw new console.error("Invalid quantity");
        
    }
    return stock + quantity;
}


export function sellProduct(stock, quantity) {
    if(!Number.isInteger(quantity) || quantity <=0) {
        throw new Error("Invalid quantity");
    }
    if (quantity > stock){
        throw new Error("Insufficient stock")
    }
    return stock - quantity;
}


export function isLowStock(stock) {
    return stock < 5;
}