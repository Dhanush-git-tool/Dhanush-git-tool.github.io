function displayitems(filter_id){
    fetch("data/Products.json").then((Response)=>Response.json())
                        .then((objectarr)=>{
                            for(let k in objectarr){
                                //filltering the id 
                                if(objectarr[k].Filter_id===filter_id){
                                    let array=objectarr[k].Products
                                    let producthtml=""
                                    //get and add the product !
                                    for(let j in array){
                                        producthtml+=makeproduct(array[j])
                                    }
                                    // Hide the Home page
                                    let row=document.querySelector(".home-content")
                                    row.style.display="none";
                                    
                                    // products displaying in the div
                                    let productdisplay=document.getElementById("myproduct");
                                    productdisplay.innerHTML=producthtml;

                                    // styleing the out div product
                                    productdisplay.style.display = "grid";
                                    productdisplay.style.gridTemplateColumns = "repeat(3, minmax(0, 1fr))";
                                    productdisplay.style.gap = "20px";
                                    productdisplay.style.marginTop = "20px";
                                    productdisplay.style.padding = "15px";
                                    productdisplay.style.boxSizing = "border-box";
                                    productdisplay.style.width = "100%";
                                    
                                    
                                   
                                    //styleing the indivial div 
                                    let myblock=document.querySelectorAll("#myproduct .productcreating")
                                    for(let l=0;l<myblock.length;l++){
                                        myblock[l].style.width = "100%";
                                        myblock[l].style.boxSizing = "border-box";
                                        myblock[l].style.textAlign = "center";
                                        myblock[l].style.border = "1px solid #dce3eb";
                                        myblock[l].style.borderRadius = "12px";
                                        myblock[l].style.padding = "15px";
                                        myblock[l].style.backgroundColor = "#ffffff";
                                        myblock[l].style.overflow = "hidden";
                                    }
                                    let allimages=document.querySelectorAll("#myproduct .productcreating img")
                                    for(let d=0 ;d<allimages.length;d++){
                                        allimages[d].style.width = "100%";
                                        allimages[d].style.height = "280px";
                                        allimages[d].style.objectFit = "contain";
                                        allimages[d].style.display = "block";
                                        allimages[d].style.margin = "0 auto";
                                        allimages[d].style.padding="10px";
                                        allimages[d].style.boxSizing = "border-box";
                                       
                                    }

                                    let allh2=document.querySelectorAll("#myproduct .productcreating h2")
                                    for(let n=0;n<allh2.length;n++){
                                        allh2[n].style.fontSize = "22px";
                                        allh2[n].style.fontWeight = "600";
                                        allh2[n].style.marginBottom = "15px";
                                        allh2[n].style.color = "#172337";
                                    }

                                    // styling for the price-cart
                                    let price_cart=document.querySelectorAll("#myproduct .productcreating .price-cart")
                                    for(let t=0 ; t<price_cart.length;t++){
                                        price_cart[t].style.display="flex";
                                        price_cart[t].style.justifyContent="space-between";
                                        price_cart[t].style.alignItems="center";
                                        price_cart[t].style.gap="10px";
                                    }
                                    let prices=document.querySelectorAll("#myproduct .productcreating span")
                                    for(let p=0;p<prices.length;p++){
                                        prices[p].style.fontSize = "18px";
                                        prices[p].style.fontWeight = "bold";
                                        prices[p].style.color = "#172337";
                                       
                                    }
                                    let cartButtons = document.querySelectorAll("#myproduct .productcreating button");

                                        for (let b = 0; b < cartButtons.length; b++) {
                                            cartButtons[b].style.borderRadius = "6px";
                                            cartButtons[b].style.padding = "9px 14px";
                                            cartButtons[b].style.fontWeight = "500";
                                            
                                        }
                                    
                                }

                            }
                         }
                            )
         // this to hide the checkout page
     document.getElementById("checkout-section").style.display="none";
}


function makeproduct(product){
  return `<div class="productcreating" id="pr${product.product_id}">
            <h2>${product.product_name}</h2>
            <img src="${product.Imgsrc}">
            <hr style="margin-bottom:10px;">
          
            <div class="price-cart">
            <span>₹${product.price}</span>
            <button class="btn btn-primary" onclick="addToCart(${product.product_id})">Add-to-cart</button>
            </div>
    </div>`
}

let cart;
if(document.cookie.includes("username=")){
    cart=JSON.parse(localStorage.getItem("Voltixcart"))||[];
}
else{
    cart=[];
    localStorage.removeItem("Voltixcart")
}//this a new type of the way easier to write code
// if(localStorage.getItem('Voltixcart')){
//     cart=JSON.parse(localStorage.getItem('Voltixcart'))
// }
// else{
//     cart=[];
// };
let usernamecookie;//this for getting the cookie username
updatecart();//this for refreh page loaded the updatecart() must be updated

function updatecart(){
    let totalQuantity= cart.reduce((accumulator,currentvalue)=>accumulator+currentvalue.quantity,0);
    document.getElementById("cart-count").innerText=totalQuantity;
    document.getElementById("cart-itemss").innerText=`(${totalQuantity} items)`;
}

//addToCart products
function addToCart(product_id){
    if(!document.cookie.includes("username=")){
        let username=prompt("Welcome to VOLTIX! Enter Your username:")
        if(!username||username.trim()===""){
            return;
        }
        document.cookie=`username=${encodeURIComponent(username.trim())};max-age=180;path=/`;
    }
    

    fetch("data/Products.json").then(Response=>Response.json())
                                .then(objarr=>{
                                    
                                           let product=objarr.flatMap(category=>category.Products).find(items=>items.product_id===product_id)

                                           if(!product){
                                            console.log("The product is not found!!")
                                            return;
                                           }
                                            else{
                                                let existingProduct=cart.find(item=>item.product_id==product_id)

                                                if(existingProduct){
                                                    existingProduct.quantity++;
                                                }
                                                else{
                                                    cart.push({
                                                        product_id: product.product_id,
                                                        product_name:product.product_name,
                                                        Imgsrc:product.Imgsrc,
                                                        price:product.price,
                                                        quantity:1
                                                    }
                                                    )
                                                }
                                            }
                                            // save the cart in the localStorage
                                            localStorage.setItem('Voltixcart',JSON.stringify(cart));//saving the updated cart to the local storage
                                            updatecart();
                                //calls the openCartDrawer here becasse the fetch is a ascronoys so that i will not wait and it will move to the next althrough the fetch will taking place only
                                OpenCartDrawer();
                               
                                updatecart();
                                
                                }
                                );
                                if(document.cookie.includes("username=")){
                                    usernamecookie=document.cookie.split("=")[1];
                                    document.getElementById('first-name').value=usernamecookie;
                                    document.getElementById('navbar-item').style.display="block"
                                    document.getElementById('navbar-item').innerText=`${usernamecookie}'s`
                                    }
              
}
// to display the home back
function showhome(){

    //  this line is for unhide
    let homecontent=document.querySelector(".home-content")
    homecontent.style.display="block";
    
    // this line is for hide the products that have aldready been there in the page
    let productdiv=document.getElementById("myproduct");
    productdiv.style.display="none";
    // this to hide the checkout page
     document.getElementById("checkout-section").style.display="none";
}

//open the cart drawer
function OpenCartDrawer(){
   document.getElementById("cart-drawer").classList.add("active");
   document.getElementById("cart-overlay").classList.add("active");
    let items = document.getElementById("cart-items");
    console.log(cart);
    items.innerHTML=""
    for(let i=0;i<cart.length;i++){
    items.innerHTML+=`
                    <div class="cart-products">
                            <img src="${cart[i].Imgsrc}" class="cart-product-img">
                            
                            <div class="product-details">
                                <h5>${cart[i].product_name}</h5>

                                <div class="product-quantity">
                                    <button onclick="decreasequantity(${cart[i].product_id})"><i class="bi bi-dash-square-fill"></i></button>
                                    <span>${cart[i].quantity}</span>
                                    <button onclick="increasequantity(${cart[i].product_id})"><i class="bi bi-plus-square-fill"></i></button>
                                </div>
                            </div>

                            <div class="cart-product-price"> 
                                <button onclick="removeitem(${cart[i].product_id})"><i class="bi bi-trash3"></i></button>
                                <p>Price: ₹${cart[i].price}</p>
                            </div>
                    </div>                
        `
    };
    if(document.cookie.includes("username=")){
    usernamecookie=document.cookie.split("=")[1];
    document.getElementById('usercookie').innerText=`${usernamecookie}'s Cart`;
    }
    updateTotal();
    
}

//close the cart drawer
function CloseCartDrawer(){
    document.getElementById("cart-drawer").classList.remove("active");
    document.getElementById("cart-overlay").classList.remove("active");
    
}
// click to remove the opacity of the background dark theme
document.getElementById("cart-overlay").addEventListener("click",()=>CloseCartDrawer());
//click to escape to remove the dark them back
document.addEventListener("keydown",(event)=>{if(event.key==="Escape"){
                                                CloseCartDrawer();
                                             }});


//clear the cart 
function clearcart(){
    cart=[];
    localStorage.setItem('Voltixcart',JSON.stringify(cart));//saving the updated cart to the local storage
    updatecart();
    if(document.getElementById("checkout-section").style.display==='block'){
        order_products();
        }
        else{
        OpenCartDrawer();
        }
}

//remove individual products from the array
function removeitem(product_id){
    let index=cart.findIndex((item)=>item.product_id==product_id);

    if(index!=-1){
        cart.splice(index,1)//this remove one item form the cart ,2 means remove the two items from the cart

    }
    localStorage.setItem('Voltixcart',JSON.stringify(cart));//saving the updated cart to the local storage
    updatecart();
    if(document.getElementById("checkout-section").style.display==='block'){
        order_products();
        }
        else{
        OpenCartDrawer();
        }
}

//decreasequantity of the product
function decreasequantity(product_id){
    let product=cart.find((item)=>item.product_id==product_id)
    if(product){
        if(product.quantity==1){
            removeitem(product_id);
            return;
        }
        else{
            product.quantity--;
        }
    }
    localStorage.setItem('Voltixcart',JSON.stringify(cart));//saving the updated cart to the local storage
    updatecart();
    if(document.getElementById("checkout-section").style.display==='block'){
    order_products();
    }
    else{
    OpenCartDrawer();
    }
}
//increasequantity of the product
function increasequantity(product_id){
    let product=cart.find((item)=>item.product_id===product_id);
    if(product){
        product.quantity++;
    }
    localStorage.setItem('Voltixcart',JSON.stringify(cart));//saving the updated cart to the local storage
    updatecart();
    if(document.getElementById("checkout-section").style.display==='block'){
        order_products();
        }
        else{
        OpenCartDrawer();
        }
}
//update total
let discountapplied; //this for the discount is applied or not
function updateTotal(){
    let subtotal=0;
    let total=0;
    let shipping=48.99;
     //use the loop to iterate the cart array so that the all the items price can be calculated
     cart.forEach(item => {
        
        subtotal+=item.price*item.quantity;
     });
    //  this is for the cart drawer
     if(subtotal<1000&&cart.length>=1){
     total=subtotal+shipping;
     document.getElementById("shipping-fee").innerText=`₹${shipping}`;
     }
     else{
        total=subtotal;
        document.getElementById("shipping-fee").innerText="Free"
     }
     document.getElementById("subtotal-price").innerText=`₹${subtotal}`;
     document.getElementById("cart-total").innerText=`₹${total}`;
     // this for the checkout calculation
     let radiobutton=document.querySelector('input[name="shipping"]:checked')
        if(radiobutton.value==='Express'){
        shipping=99;
        total=subtotal+shipping;
        document.getElementById("shipping-charges").innerText=`₹${shipping}`;
        }
        else{
            if(radiobutton.value==='standard'){
                if(subtotal<1000&&cart.length>=1){
                    shipping=48.99;
                    total=subtotal+shipping;
                    document.getElementById("shipping-charges").innerText=`₹${shipping}`;
                    }
                    else{
                       total=subtotal;
                       document.getElementById("shipping-charges").innerText="Free"
                    }
                    
            }
        }
        let discount=0;
        if(discountapplied){
        if(document.getElementById("discount-code").value.toLowerCase()==='code*123'){
            discount=250;
            document.getElementById("applying-dicount").innerText=discount;
        }
        else{
            document.getElementById("applying-dicount").innerText=discount;
        }
        }

        document.getElementById("checkout-subtotal").innerText=`₹${subtotal}`;
        document.getElementById("applying-dicount").innerText=discount;
        document.getElementById("total-amount-summary").innerText=total-discount;
        document.getElementById("total-pay-amt").innerText=`₹ ${total-discount}`;

}

// display checkout page
function showcheckout(){
    if(cart.length>0){
    document.querySelector(".home-content").style.display="none"
    document.getElementById("myproduct").style.display="none";
    document.getElementById("checkout-section").style.display="block";
    CloseCartDrawer();
    order_products()
    }
}
// the click of the applictions gpay,phonepe,cod

function selectedapp(selectedupis){
    // remove the selected upi before
    document.querySelectorAll(".upi-app-icons .app-div").forEach(items=>{
        items.style.borderColor="transparent";
        items.style.boxShadow="none";
        });

    // user on click function
    document.getElementById(`${selectedupis}`).style.borderColor="#0F766E";
    document.getElementById(`${selectedupis}`).style.boxShadow=" 0 0 0 2px rgba(15, 118, 110, 0.12)";
}

// Payment method and its options slideing down using the jquery
$('input[name=payment]').on('change',(event)=>{
    // geting the event for the payemnt option
    const selectedpayement=event.currentTarget.value
    $('.Card-Details,.upi-app,.cod-details').hide();

    if(selectedpayement==='card'){
        $('.Card-Details').slideDown(1000);
    }
    else if(selectedpayement==='upi'){
        $('.upi-app').slideDown(1000);
    }
    else if(selectedpayement==='cod'){
        $('.cod-details').slideDown(1000);
    }
})
if(document.cookie.includes("username=")){
    usernamecookie=document.cookie.split("=")[1];
    document.getElementById('first-name').value=usernamecookie;
    document.getElementById('navbar-item').style.display="block"
    document.getElementById('navbar-item').innerText=`${usernamecookie}'s`
    }

function order_products(){
   let items = document.getElementById("product-localstorage");
    items.innerHTML=""
    for(let i=0;i<cart.length;i++){
    items.innerHTML+=`
                    <div class="order-products">
                            <img src="${cart[i].Imgsrc}" class="cart-product-img">
                            
                            <div class="product-details">
                                <h5>${cart[i].product_name}</h5>

                                <div class="product-quantity">
                                    <button onclick="decreasequantity(${cart[i].product_id})"><i class="bi bi-dash-square-fill"></i></button>
                                    <span>${cart[i].quantity}</span>
                                    <button onclick="increasequantity(${cart[i].product_id})"><i class="bi bi-plus-square-fill"></i></button>
                                </div>
                            </div>

                            <div class="cart-product-price"> 
                                <button onclick="removeitem(${cart[i].product_id})"><i class="bi bi-trash3"></i></button>
                                <p>Price: ₹${cart[i].price}</p>
                            </div>
                    </div>                
        `
    };
    console.log(items.innerHTML);
    updateTotal();
}
function placeorder(){
   if(cart.length===0){
    return;
   }
let form=document.getElementById('user-form');
if(!form.checkValidity()){
  form.reportValidity();
  return;
}
let payemnt=document.querySelector('input[name="payment"]:checked');
if(payemnt===null){
    alert("Please choose the payement option! to proceed!");
return;
}
if(payemnt.value==="card"){
let cardnumber=document.getElementById("card-number");
let cardname=document.getElementById("card-name");
let cardexpiry=document.getElementById("expiry-date");
let cardcvv=document.getElementById("cvv");
if(cardnumber.value.trim()===""||cardname.value.trim()===""||cardexpiry.value.trim()===""||cardcvv.value.trim()===""){
alert('Please enter all the details of the card!!');
return;
}
}
if(payemnt.value==="upi"){
    let upid=document.getElementById("upi-id");

if(upid.value.trim()===""){
alert("Please Enter the UPI ID to proceed!")
return;
}
}
document.getElementById('success-overlay').style.visibility="visible";
}
function continue_shopping(){
    clearcart();
    showhome();
    document.getElementById('success-overlay').style.visibility="hidden";
    document.getElementById('user-form').reset();// resetting the input data
    // reset the input of the checked payment
    document.querySelector('input[name="payment"]:checked').checked=false;
    //  reset the inputs of the payements
    document.getElementById("card-number").value="";
    document.getElementById("card-name").value="";
    document.getElementById("expiry-date").value="";
    document.getElementById("cvv").value="";
    document.getElementById("upi-id").value="";

    $('.Card-Details,.upi-app,.cod-details').hide();

}
// function refrehpage(){
//     location.reload();
// }