import { useState } from "react";
import { Component } from "react";
import './App.css'

const products = [{
  name: "Nike Metcon 2",
  price: "130",
  color: "red",
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/1.jpg"
}, {
  name: "Nike Metcon 2",
  price: "130",
  color: "green",
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/2.jpg"
}, {
  name: "Nike Metcon 2",
  price: "130",
  color: "blue",
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/3.jpg"
}, {
  name: "Nike Metcon 2",
  price: "130",
  color: "black",
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/4.jpg"
}, {
  name: "Nike free run",
  price: "170",
  color: "black",
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/7.jpg"
}, {
  name: "Nike Metcon 3",
  price: "150",
  color: "green",
  img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/5.jpg"
}];

const IconSwitch = ({ icon, onSwitch }) => {
  return (
    <div className="icons" onClick={onSwitch}>
      <span class="material-icons">{icon}</span>
    </div>
  )
}

const ShopCard  = ({ product }) => {
  const {name, price, color, img} = product
  return (
    <div className="card-container">
      <h2 className="product-name">{name}</h2>
      <span className="product-color">{color}</span>
      <img src={img} alt={name} className="product-image"/>
      <div className="price-container">
        <div className="price">{price}</div>
        <button className="add-btn">ADD TO CARD</button>
      </div>
    </div>
  )
}

const ShopItem  = ({ product }) => {
  const {name, price, color, img} = product
  return (
    <div className="list-container">
      <h2 className="product-name">{name}</h2>
      <span className="product-color">{color}</span>
      <img src={img} alt={name} className="product-image-list"/>
      <div className="price-container">
        <div className="price">${price}</div>
        <button className="add-btn">ADD TO CARD</button>
      </div>
    </div>
  )
}

const CardsView  = ({ cards }) => {
  return (
    <div className="cards">
      {cards.map((product, index) => (
        <ShopCard index={index} product={product}/>
      ))}
    </div>
  )
}

const ListView  = ({ items }) => {
  return (
    <div className="items-list">
      {items.map((product, index) => (
        <ShopItem index={index} product={product}/>
      ))}
    </div>
  )
}

const Store = () => {
  const [viewMode, setViewMode] = useState("view_module");

  const switchFunc = () => {
    setViewMode(viewMode === "view_module" ? "view_list" : "view_module")
  }

    return(
      <>
      <IconSwitch icon={viewMode} onSwitch={switchFunc}/>
      {viewMode === "view_module" ? (
        <CardsView cards={products}/>
      ):(
        <ListView items={products}/>
      )}  
      </>
    )
  
}


function App() {
  return (
    <div className="main-container">
      <Store/>
    </div>
  )
}

export default App
