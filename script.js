  emailjs.init({
    publicKey: "b5svdVxIRoSqU2S_D",
});

const buttons = document.querySelectorAll(".sd");
const message = document.getElementById("name");
 const successmessage = document.getElementById("success-message");
 const cartmessage = document.getElementById("cart-message");
 const form = document.getElementById("booking-form");
const element = document.getElementById("cart-items");
const total = document.getElementById("total-price");
const info = document.querySelector(".info-icon");
const noItem  = document.querySelector(".item-case");
const noItemtext  = document.querySelector(".item-cases");
 const bookbtn = document.querySelector(".btn");
 const menuBtn = document.querySelector(".menu-btn");

let cart = [];
updateCart();

 
buttons.forEach(function(button) {
    
    button.addEventListener("click",function(){
 const serviceBox = button.parentElement;
 const serviceName = serviceBox.querySelector("span").innerText;
 const price = serviceBox.querySelector(".sb") .innerText;

 const changePrice = parseFloat(price.replace("₹", ""));  // this is used to convert ₹30.00 to 30 bec calculation take 30 no string

 const dublicateItem = cart.findIndex(function(item){
   return item.name === serviceName;
 });
 if(dublicateItem ===-1){
  cart.push({
    name: serviceName,
    price: changePrice
 });
 button.textContent ="Remove Item ⊖";
  button.style.color = "red";
button.style.backgroundColor = "#ffe5e5";
 }
 else{
cart.splice(dublicateItem,1);
button.textContent ="Add Item ⊕";
 button.style.color = "";
button.style.backgroundColor = "";
 }

updateCart();
});
 });
function updateCart(){
   element.innerHTML="";
   if(cart.length===0){
   info.style.display ="block";
noItem.style.display = "flex";
noItemtext.style.display = "flex";

 form.style.pointerEvents ="none";
      form.style.opacity="0.6";

      cartmessage.textContent =" ⓘ add the item to the cart to book"

//successmessage.textContent="";

document.getElementById("name").value="";
document.getElementById("email").value="";
document.getElementById("phone-number").value="";
   }
else{
   info.style.display ="none";
noItem.style.display = "none";
noItemtext.style.display = "none";

  form.style.pointerEvents ="auto";
   form.style.opacity="1";

   cartmessage.textContent ="";
}

 let totalamount = 0;

 cart.forEach(function(item,index){
    
 element.innerHTML += `
    <div class="cart-row">
        <span>${index + 1}</span>
        <span>${item.name}</span>
        <span>₹${item.price}</span>
    </div>
`;
   totalamount += item.price;
});
total.textContent = `₹${totalamount}`;
 
 }
 
 bookbtn.addEventListener("click",function(){ 
   const name = document.getElementById("name").value; 
   const email = document.getElementById("email").value; 
   const phone = document.getElementById("phone-number").value;
   const services = cart.map(item => item.name).join(", ");
const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

if (!document.getElementById("name").checkValidity()) {
    document.getElementById("name").reportValidity();
    return;
}

if (!document.getElementById("email").checkValidity()) {
    document.getElementById("email").reportValidity();
    return;
}

if (!document.getElementById("phone-number").checkValidity()) {
    document.getElementById("phone-number").reportValidity();
    return;
}

    emailjs.send( 
      "service_dz0p62o",
       "template_ldt62kx", 
       { name: name,
          email: email, 
          phone: phone,
         services: services,
         total: totalAmount,
         } ) 
      
          .then(function(){ 
           
            successmessage.textContent=" ⓘ Email send seccessfully";
            setTimeout(function(){
              
             successmessage.textContent="";
               
         document.getElementById("name").value="";
document.getElementById("email").value="";
document.getElementById("phone-number").value="";

 cart = [];
updateCart();

buttons.forEach(function(button) {
    button.textContent = "Add Item ⊕";
    button.style.color = "";
    button.style.backgroundColor = "";
});
         },3000) 
      })

   .catch(function(error){ 
      successmessage.textContent=" ⓘ Failed to send email"; 
   console.log("Status:", error.status);
console.log("Text:", error.text);
      console.log(error); 

      
}) 
} 
)


menuBtn.addEventListener("click", function(){
document.querySelector(".list").classList.toggle("active");

});
