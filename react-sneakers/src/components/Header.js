function Header (props){
    return (<header className="d-flex justify-between align-center p-40">
    <div className="d-flex align-center">
      
    <img width={40} height={40} src ="/img/logo.png" alt="logo" />
      <div>
        <h3 className="text-uppercase">Fashion sneakers</h3>
        <p>The best sneakers store</p>
      </div>
      
      </div>
      <ul className="d-flex">
        <li onClick={props.onClickCart} className="mr-30 cu-p">
        
        <img width={18} height={18} src ="/img/carz.svg" alt="carz"/>
          <span>520 $</span>
          </li>
        
          <li className="mr-20 cu-p">
          <img width={18} height={18} src ="/img/love.svg" alt="love"/>
          </li>
         
          <li>
          <img width={18} height={18} src ="/img/user.svg" alt="user"/>
          </li>
          
        
      </ul>
    
  </header> 
    );
}
export default Header;