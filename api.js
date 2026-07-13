let Api = "https://fakestoreapi.com/products/";

fetch(Api)
  .then((data) => {
    console.log(data);
    return data.json();
  })

  .then((jsdata) => {
    jsdata.forEach((c,i,t)=>{

        

        let api = document.querySelector(".api");
        let apiCard = document.createElement("div")
    
        apiCard.innerHTML = `<h1>${c.title.slice(0,50)}...</h1> <img src="${c.image}"/> <p>${c.description.slice(0,200)}...</p> <h5>catagory : ${c.category}</h5> <button>$${c.price}</button>`;

        api.append(apiCard)
    })

    // category: "men's clothing"
    // description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday"
    // id: 1
    // image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
    // price: 109.95
    // rating: {rate: 3.9, count: 120}
    // title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops"

  });
