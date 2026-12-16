// GebetaGo sample data. This is frontend demo data, not a real database.
window.FOOD_DATA = {
  restaurants: [
    {id:"lakeview",name:"Lakeview Kitchen",category:"Traditional",rating:"4.8",time:"25–35 min",fee:35,description:"Comforting local favorites, made fresh every day.",image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",featured:true},
    {id:"nile-pizza",name:"Blue Nile Pizza",category:"Pizza",rating:"4.7",time:"30–40 min",fee:40,description:"Hand-stretched dough, rich sauce and bubbling cheese.",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85",featured:true},
    {id:"burger-house",name:"Burger House",category:"Burgers",rating:"4.6",time:"20–30 min",fee:30,description:"Juicy burgers, crisp fries and generous portions.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",featured:true},
    {id:"buna-corner",name:"Buna Corner",category:"Coffee",rating:"4.9",time:"15–25 min",fee:25,description:"Coffee, pastries and a cozy little break.",image:"https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=85",featured:false}
  ],
  menu: [
    {id:"m1",restaurantId:"lakeview",name:"Traditional Mixed Plate",description:"A generous plate of local favorites and fresh sides.",price:420,image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85"},
    {id:"m2",restaurantId:"lakeview",name:"Spiced Lentil Stew",description:"Slow-cooked lentils with warm spices and fresh bread.",price:260,image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85"},
    {id:"m3",restaurantId:"nile-pizza",name:"Margherita Pizza",description:"Tomato, mozzarella, basil and a crisp golden crust.",price:450,image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=85"},
    {id:"m4",restaurantId:"nile-pizza",name:"Chicken Supreme",description:"Chicken, peppers, onions and melted cheese.",price:560,image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85"},
    {id:"m5",restaurantId:"burger-house",name:"Classic Burger",description:"Grilled beef, lettuce, tomato and house sauce.",price:320,image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=85"},
    {id:"m6",restaurantId:"burger-house",name:"Crispy Chicken Burger",description:"Crunchy chicken, slaw and creamy dressing.",price:350,image:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=85"},
    {id:"m7",restaurantId:"buna-corner",name:"Cappuccino",description:"Rich espresso finished with silky steamed milk.",price:110,image:"https://images.unsplash.com/photo-1534778101976-62842a8c7f6b?auto=format&fit=crop&w=700&q=85"},
    {id:"m8",restaurantId:"buna-corner",name:"Caramel Latte",description:"Smooth espresso, milk and a touch of caramel.",price:145,image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85"}
  ]
};