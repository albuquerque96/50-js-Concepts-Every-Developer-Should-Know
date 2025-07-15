function washDish() {
    console.log('Washing dish');
    dryDish()
    console.log("Finished Washing Dish");
}
    
function dryDish() {
    console.log('Drying Dish');
    storeDish()
    console.log("Finished Drying Dish");
}

function storeDish() {
     console.log("Storing dish");
}

washDish()