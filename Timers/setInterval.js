let counter = 1;
let interval = setInterval(function() { 
    console.log("Counter:", counter);
    counter++;
    if (counter > 5){ 
        clearInterval(interval); // Stop the interval after 5times 
        }
}, 1000);