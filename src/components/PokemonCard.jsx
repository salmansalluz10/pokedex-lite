import React, {useState,useEffect } from "react";

const PokemonCard =({pokemon,onCardClick})=>
    {
  const [isFav,setIsFav] = useState(false);

  useEffect(()=>{
    const saved = JSON.parse(localStorage.getItem("my_favs"))||[];
    setIsFav(saved.includes(pokemon.id));
  },[pokemon.id]);

  const handleFav=(e)=>{
    e.stopPropagation()
    let saved = JSON.parse(localStorage.getItem("my_favs"))||[];
    
    if (saved.includes(pokemon.id)){
      saved = saved.filter(id=>id!==pokemon.id);
      setIsFav(false);
    }else{
      saved.push(pokemon.id);
      setIsFav(true);
    }
    localStorage.setItem("my_favs",JSON.stringify(saved));
  };

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm pt-3 custom-card" onClick={onCardClick} style={{cursor: 'pointer',backgroundColor:'transparent',border:'2px solid white'}}>
        <div className="position-absolute top-0 end-0 p-2">
          <button className="btn shadow-sm" onClick={handleFav}>
            {isFav?<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Pok%C3%A9_Ball_icon.svg/960px-Pok%C3%A9_Ball_icon.svg.png?_=20161023215848" alt="pokeball" width={"30px"}/>:"🤍"}
          </button>
        </div>
        <img src={pokemon.sprites.other["official-artwork"].front_default} className="card-img-top px-4" alt={pokemon.name}/>
        <div className="card-body text-center">
          <h5 className="card-title text-capitalize text-light fw-bold">{pokemon.name}</h5>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;