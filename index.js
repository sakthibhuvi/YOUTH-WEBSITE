

var products=document.getElementById("products")
var search=document.getElementById("one")
var productlist=products.querySelectorAll("div")
var button=products.querySelector("button")
var payment=document.getElementById("pay")
search.addEventListener("keyup",function(){
    var entered=event.target.value.toUpperCase()

    for(count=0;count<productlist.length;count=count+1){
var productname=productlist[count].querySelector("h4").textContent
if(productname.toUpperCase().indexOf(entered)<0) {
    productlist[count].style.display="none"
    
}
else{
    productlist[count].style.display="block"
}
    }
})
var womenproducts=document.getElementById("women-product")
var searchs=document.getElementById("two")
var productlist1=womenproducts.querySelectorAll("div")
searchs.addEventListener("keyup",function(){
    var enter=event.target.value.toUpperCase()
    for(i=0;i<productlist1.length;i=i+1){
        var productname1=productlist1[i].querySelector("h4").textContent
        if (productname1.toUpperCase().indexOf(enter)<0) {
            productlist1[i].style.display="none"
            
        } else {

             productlist1[i].style.display="block"
        }
    }
})
var sub=document.getElementById("submit")

sub.addEventListener("click",()=>{
    window.alert("thanks for your response😊")
})
function buy(){

}






