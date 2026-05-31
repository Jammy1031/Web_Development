function login(){


    let username =
    document.getElementById("username").value;


    let password =
    document.getElementById("password").value;


    if(username === "Kyungseoki3"
    && password === "70064204"){


        alert("Login Successful!");


        window.location.href = "home.html";
    }


    else{


        alert("Incorrect Username or Password");


    }
}


let foods = [];
let totalPrice = 0;


function addOrder(food, price){


    foods.push(food);


    totalPrice += price;


    document.getElementById("orders").innerHTML =
    "Orders: " + foods.join(", ");


    document.getElementById("total").innerHTML =
    "Total: ₱" + totalPrice;
}


function goToPayment(){


    if(totalPrice <= 0){


        alert("Please add an order first.");


    }


    else{


        window.location.href = "payment.html";


    }
}


function showPaymentFields(){


    let paymentType =
    document.getElementById("paymentType").value;


    document.getElementById("gcashFields")
    .style.display = "none";


    document.getElementById("cardFields")
    .style.display = "none";


    if(paymentType === "GCash"){


        document.getElementById("gcashFields")
        .style.display = "block";


    }


    else if(paymentType === "Credit Card"){


        document.getElementById("cardFields")
        .style.display = "block";


    }
}


function payNow(){


    let paymentType =
    document.getElementById("paymentType").value;


    if(paymentType === ""){


        alert("Please select payment method.");
        return;
    }


    // GCASH
    if(paymentType === "GCash"){


        let gcashNumber =
        document.getElementById("gcashNumber").value;


        let gcashAmount =
        document.getElementById("gcashAmount").value;


        if(gcashNumber === ""
        || gcashAmount === ""){


            alert("Please fill up all GCash details.");
            return;
        }
    }


    // CREDIT CARD
    else if(paymentType === "Credit Card"){


        let cardNumber =
        document.getElementById("cardNumber").value;


        let cardAmount =
        document.getElementById("cardAmount").value;


        if(cardNumber === ""
        || cardAmount === ""){


            alert("Please fill up all Credit Card details.");
            return;
        }
    }


    alert(
        "Payment Successful using "
        + paymentType
    );


    window.location.href = "status.html";
}
