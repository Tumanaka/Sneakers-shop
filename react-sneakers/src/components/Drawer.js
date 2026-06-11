function Drawer ({ onClose, onRemove, items=[]}){
    return (
        <div  className="overlay">
        <div className="drawer" >
        <h2 className="d-flex justify-between mb-30">
        Cart
          <img onClick={onClose} className="cu-p " src="/img/krest.svg" />
          </h2>
          {
            items.length>0 ? ( <div> <div className="items">
            {
              items.map((obj)=> (
                <div key={obj.id } className ="cartItem d-flex align-center mb-20">
                <img className="mr-20" width={70} height={70} src={obj.imageUrl}alt="Sneakers" />
                  <div className="mr-20">
                    <p className="mb-5">{obj.title}</p>
                    <b>{obj.price} $</b>
                  </div>
                  <img onClick={() => onRemove(obj.id)}className="remove" src="/img/krest.svg" alt="Remove"/>
                </div>
              ))
            }
          </div>
           <div className="cartTotalBlock">
           <ul >
             <li>
               <span>Total:</span>
               <div></div>
               <b>1040 $</b>
             </li>
             <li>
             <span>Tax 5%:</span>
               <div></div>
               <b>52 $</b>
             </li>
           </ul>
 
           <button className="greenButton">
             Checkout <img src ="/img/arow.svg"/>
             </button>
            
         </div>
         </div>) : ( <div class="cartEmpty d-flex align-center justify-center flex-column flex">
        <img class="mb-20" width="120px" height="120px" src="/img/empty.jpg" />
        <h2>Cart is empty</h2>
        <p class="opcity-6">Add at least one pair of sneakers to place an order</p>
        <button onClick= {onClose}class="greenButton">
        <img src ="/img/arow.svg" alt="Arrow"/> Go back 
        </button>
       </div>
         ) }
         
      

      
        
        
         
       
      </div>
      </div>
      

    );
}
export default Drawer;