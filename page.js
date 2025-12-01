const prompt =require("prompt-sync")();

const products =[];
const cart=[];
const menu=`

0:closed 
1: Afficher list produits 
2: Ajouter des produits à un panier 
3: afficher son panier avec le total 
4: supprimer un produit du panier 
5: 

`
console.log(menu);



let id=1
function AjouterProduits(){

let nom =prompt("entre nom de produit : ");
let price = Number(prompt("entre price de produit : "));
let stock = Number( prompt("entre stock de produit : "));

let produit ={

 id:id,
nom:nom,
price:price,
stock:stock,
};

products.push(produit);

id++;

}

function afficherProduits() {
   console.table(products);
}






function ajouterAuPanier() {
 
let n=Number(prompt("choisir les produit : "));
let quantité =Number(prompt("entrez quantité : "));

let totalHT = cart.reduce((acc, item) => {
  return acc + (item.price * item.quantity);  
}, 0);


let pro= products.find(pro=> pro.price)

let prod = products.find(prod => n === prod.id )

if(!prod){
   console.log("not desponible")
return
}else{

}
   if(prod.stock - quantité < 0){
      console.log(("not despo"));
      
return
   }
   else{
      prod.stock - quantité
   }




cart.push({quantity : quantité , idProduit: prod.id ,price: pro.price , totalHT })

 console.log("product added to cart ");

}



function afficherPanier() {

console.table(cart);


}


function supprimerDuPanier() {

let supprimerId = Number (prompt("entres produit supprimer : "));

let  index = cart.findIndex(item => item.idProduit === supprimerId);

if(index === -1){
   console.log("no disponoble");
   return
}else {
   cart.splice(index, 1);
}
console.log(cart)
}









 
while(true){
   let commend = Number(prompt("entre nomber "));
   if (commend==0){
   console.log("closed");
   break;
   }




switch(commend){

case 1:
    AjouterProduits();
   
break;

case 2:
   afficherProduits()
   break;

case 3:

 ajouterAuPanier()
   break;

case 4:

afficherPanier() 
   break;

case 5:

supprimerDuPanier() 
   break;


case 6:

case 7:



}
}