let productDetail = "This is new arrival product which is made with cotton. This is limited edition for sale";
let lowerCaseDetail = productDetail.toLowerCase();
if(lowerCaseDetail.includes("cotton")){
    console.log("Material: Cotton");
    if(lowerCaseDetail.includes("sale")){
        console.log("Category: Sale Item");
    }
    if(lowerCaseDetail.includes("New arRival")){
    console.log("Status: New Arrival");
    }
    if(lowerCaseDetail.includes("limited edition")){
    console.log("Availability: Limited");
    }
}
else{
    console.log("Tag: General");
}