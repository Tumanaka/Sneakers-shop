import Card from './components/Card/Card';
import Drawer from './components/Drawer';
import React from 'react';
import axios from 'axios';
import Header from './components/Header';



function App() {
  const [items, setItems] =React.useState([]); 
  const [cartItems, setCartItems] =React.useState([]);
  const [favorites, setFavorites] =React.useState([]);
  const [searchValue, setSearchValue] =React.useState('');  
  const [cartOpened, setCartOpened]= React.useState(false);
  const [isLoading, setIsLoading] = React.useState (true);
  React.useEffect (() => {
 async function fetchData (){
  
  const cartResponse = await axios.get ('https://63c9b312904f040a96635183.mockapi.io/cart');
   const itemsResponse = await axios.get ('https://63c9b312904f040a96635183.mockapi.io/items');
  
   setIsLoading(false);
   setCartItems(cartResponse.data);
    setItems(itemsResponse.data);

 }
 fetchData ();
},[]);

const onAddToCart =(obj) => {
  if (cartItems.find((item)=> Number(item.id)===Number(obj.id ))) {
    axios.delete ('https://63c9b312904f040a96635183.mockapi.io/cart/${id}');
    setCartItems((prev)=> prev.filter((item)=> Number(item.id)!==Number(obj.id)));

  } else {
  axios.post ('https://63c9b312904f040a96635183.mockapi.io/cart', obj);
  setCartItems ((prev)=> [... prev, obj] );
  }
};
const onRemoveItem = (id) => {

  axios.delete(`https://63c9b312904f040a96635183.mockapi.io/cart/${id}`);
 setCartItems ((prev) => prev.filter (item=> item.id  !== id ));
};

const onAddToFavorite = (obj) => {
  //axios.post ('https://63c9b312904f040a96635183.mockapi.io/', obj);
  
  setFavorites ((prev)=> [... prev, obj] );
};
const onChangeSearchInput = (event)=> {
 setSearchValue (event.target.value);
};

const renderItems =()=> {
  return isLoading ? [...Array(12)] :items.filter(item => item.title.toLowerCase().includes (searchValue.toLowerCase())).map((item, index)=>(
    <Card
    key={index}
    title={item.title}
    price={item.price}
    imageUrl={item.imageUrl}
    onFavorite ={(obj)=> onAddToFavorite(obj)}
    onPlus={(obj)=> onAddToCart(obj)}
    added={cartItems.some(obj=>Number(obj.id)===Number(item.id))}
    Loading={isLoading}
    {...item}
    />
   ))

}
  return (
    <div className="wrapper clear">
      {cartOpened ? <Drawer items={cartItems} onClose={() => setCartOpened(false)} onRemove={onRemoveItem}/> : null } 
        <Header onClickCart={() => setCartOpened(true)} />

      <img width={1080} height={600} src ="/img/intro.jpg" alt="intro"/>
      <div className="content p-40">
        <div className="d-flex align-center justify-between mb-40">
        <h1 >All sneakers</h1>
       
      
        <div className="search-block d-flex">
        <img  src ="/img/search.svg" alt="search"/>
        {searchValue && <img onClick={() => setSearchValue(' ')} className=" clear cu-p " src="/img/krest.svg" alt="Clear"/>}
          <input onChange={onChangeSearchInput} value={searchValue} placeholder="Search..." />

        </div>
        </div>
        <div className= "d-flex flex-wrap">
        
         {renderItems()}
       
        
      
        </div>
      </div>
    </div>
   
  );
}

export default App;
