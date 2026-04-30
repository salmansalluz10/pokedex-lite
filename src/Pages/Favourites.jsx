import React, {useState, useEffect} from "react";
import {Link,useNavigate} from "react-router-dom";
import PokemonCard from "../components/PokemonCard";
import poke from '../assets/poke2.jpg'
import emptyImg from '../assets/empty.png'


const Favorites=()=>{
  const [favPokemons,setFavPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


  const clearAll=()=>{
    setFavPokemons([])
    localStorage.removeItem("my_favs");
  }


  useEffect(()=>{
    const fetchFavorites = async()=>{
    const savedIds = JSON.parse(localStorage.getItem("my_favs"))||[];
      
      if(savedIds.length === 0){
        setLoading(false);
        return;
      }

      try {
        const promises = savedIds.map(async(id)=>{
          const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
          return await res.json();
        });

        const results = await Promise.all(promises);
        setFavPokemons(results);
      }catch(err) {
        console.log("Error fetching favorites:",err);
      }finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  },[]);

  return (

    <div className="p-4" style={{minHeight:"100vh",backgroundImage:`linear-gradient(rgba(0,0,0,0.5)),url(${poke})`,backgroundSize:"cover",backgroundPosition:"center"}}>
      <div className="d-flex justify-content-between">
          <div className="d-flex align-items-center mb-4 gap-3">
            <Link to={'/home'}><i class="fa-solid fa-arrow-left text-light" style={{cursor:"pointer"}}></i></Link>
          </div>

          <div>
            <button className="btn btn-danger fw-bold" onClick={clearAll}>Clear All</button>
          </div>
      </div>

      {loading?(
        <div className="text-center my-5">Loading your favorites...</div>
      ) 
      : 
      (
        <div className="row">
            <div>
                <h1 className="text-center text-light fw-bold">Your favourites</h1>
            </div>
          {favPokemons.length>0?(
            favPokemons.map((pokemon)=>(
              <PokemonCard key={pokemon.id} pokemon={pokemon} onCardClick={()=>{}}/>
            ))
          ) 
          : 
          (
            <div className="d-flex flex-column justify-content-center align-items-center" style={{minHeight:"100vh"}}>
                <img src={emptyImg} alt="empty-pokemon-img" width={"300px"}/>
                <h1 className="text-light">Empty List !!</h1>
                <Link to={'/home'}><button className="btn btn-link text-light">GO Back</button></Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Favorites;