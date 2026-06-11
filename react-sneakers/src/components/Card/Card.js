import React from 'react';
import ContentLoader from 'react-content-loader';
import styles from './Card.module.scss';


function Card ({id, onFavorite, imageUrl, title, price, loading = false, onPlus, added = false}){
    const[isAdded, setIsAdded] = React.useState(added);
    const[isFavorite, setIsFavorite] = React.useState(false);
    const onClickPlus = () => {
        onPlus ({title, imageUrl, price});
        setIsAdded(!isAdded);
    };
    const onClickFavorite = ()=> {
        onFavorite({id, title, imageUrl, price});
        setIsFavorite(!isFavorite);
    };
    return ( 
        <div className={styles.card}>
        {loading ? (
          <ContentLoader
            speed={2}
            width={155}
            height={250}
            viewBox="0 0 155 265"
            backgroundColor="#f3f3f3"
            foregroundColor="#ecebeb">
            <rect x="1" y="0" rx="10" ry="10" width="155" height="155" />
            <rect x="0" y="167" rx="5" ry="5" width="155" height="15" />
            <rect x="0" y="187" rx="5" ry="5" width="100" height="15" />
            <rect x="1" y="234" rx="5" ry="5" width="80" height="25" />
            <rect x="124" y="230" rx="10" ry="10" width="32" height="32" />
          </ContentLoader>
        ) : (
          <>
            {onFavorite && (
              <div className={styles.favorite} onClick={onClickFavorite}>
<img  src ={isFavorite ? '/img/heart.svg' : '/img/heart1.svg'} alt="Unliked"/>
</div>
            )}
<img width ='100%' heigt= {130} src={imageUrl} alt="Sneakers" />
<h5>{title}</h5>
<div className="d-flex justifly-between align-center ">
  <div className="d-flex flex-colomn">
    <span>Price:</span>
    <b>{price} $</b>
    </div>
   
    <img className={styles.plus} onClick={onClickPlus} src ={isAdded ? "/img/point.svg" : "/img/plus.svg"}/>
    

</div>
</>
)}
</div>

    );
}
export default Card;