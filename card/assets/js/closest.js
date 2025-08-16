let heart=document.querySelector(".heart");

let card=heart.closest(".card")

let product={
image: card.querySelector("img").src,
title: card.querySelector(".cardTitle").textContent,
description: card.querySelector(".cardText").textContent,
price: card.querySelector(".cardPrice").textContent
}
console.log(product)