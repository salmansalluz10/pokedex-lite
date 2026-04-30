import React, {useEffect,useState} from "react";
import {Link,useNavigate} from "react-router-dom";
import Filter from "../components/Filter";
import PokemonCard from "../components/PokemonCard";
import Pagination from "../components/Pagination";
import PokemonModal from "../components/PokemonModal";
import poke from '../assets/poke2.jpg'

const Home=()=>{
    const [allPokemonNames,setAllPokemonNames] = useState([]);
    const [displayPokemons,setDisplayPokemons] = useState([]);
    const [searchTerm,setSearchTerm] = useState("");
    const [selectedType,setSelectedType] = useState("");
    const [loading,setLoading] = useState(true);
    const [offset,setOffset] = useState(0);
    const [totalCount,setTotalCount] = useState(0);
    const [selectedPokemon,setSelectedPokemon] = useState(null);

    const navigate = useNavigate();

    useEffect(()=>{
        const fetchMasterList = async()=>{
            try{
                const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=1100`);
                const data = await res.json();
                setAllPokemonNames(data.results);
            }catch(err){
                console.log("Error fetching api:", err);
            }
        };
        fetchMasterList();
    },[]);

    useEffect(()=>{
        const fetchCurrentPageDetails = async()=>{
            if(allPokemonNames.length === 0) return;
            setLoading(true);
            try{
                const filtered = allPokemonNames.filter((p) =>
                    p.name.toLowerCase().includes(searchTerm.toLowerCase())
                );
                setTotalCount(filtered.length);
                const currentBatch = filtered.slice(offset,offset+20);
                const promises = currentBatch.map(async(item)=>{
                    const detailRes = await fetch(item.url);
                    return await detailRes.json();
                });

                let results = await Promise.all(promises);

                if(selectedType!=="") {
                    results = results.filter(p=>p.types.some(t=>t.type.name===selectedType));
                }
                setDisplayPokemons(results);
            }catch(err){
                console.log(err);
            }finally{
                setLoading(false);
            }
        };
        fetchCurrentPageDetails();
    },[offset,searchTerm,allPokemonNames,selectedType]);

    useEffect(()=>{
        setOffset(0);
    },[searchTerm,selectedType]);

    const totalPages = Math.ceil(totalCount/20);

    const handleHomeClick=()=>{
        setOffset(0);
        setSearchTerm("");
        setSelectedType("");
    };

    return (
        <div className="p-4 min-vh-100" style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${poke})`,backgroundSize: 'cover',backgroundAttachment: 'fixed',backgroundPosition:"center"}}>
            <div className="row align-items-center mb-4">
                <div className="col-md-4" onClick={handleHomeClick} style={{cursor:"pointer"}}>
                    <h2 className="fw-bold text-light m-0">Pokédex Lite
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Pok%C3%A9_Ball_icon.svg/960px-Pok%C3%A9_Ball_icon.svg.png"
                         alt="pokemonball" width={"30px"} className="mb-1 ms-2" />
                    </h2>
                </div>

                <div className="col-md-8 d-flex justify-content-md-end align-items-center gap-2 mt-3 mt-md-0">
                    <input type="text" className="form-control shadow-sm bg-transparent fw-bold text-light custom-placeholder" style={{maxWidth:'300px',border:"2px solid white"}}placeholder="Search Pokémon..." value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}/>
                    <button className="btn poke-btn" onClick={()=>navigate('/favourites')}>
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Pok%C3%A9_Ball_icon.svg/960px-Pok%C3%A9_Ball_icon.svg.png"
                            alt="fav" width={"30px"} />
                    </button>
                </div>
            </div>

            <div className="d-flex justify-content-end mb-5">
                <div style={{minWidth:'200px'}}>
                    <Filter selectedType={selectedType} setSelectedType={setSelectedType}/>
                </div>
            </div>

            {loading ? (
                <div className="text-center my-5 py-5 text-light">
                    <div className="spinner-border text-light" role="status"></div>
                    <p className="mt-2 fw-bold">Fetchimg the Pokédex...</p>
                </div>
            )
            :
            (
                <>
                    <div className="row">
                        {displayPokemons.length>0?(
                            displayPokemons.map((pokemon)=>(
                                <PokemonCard key={pokemon.id} pokemon={pokemon} onCardClick={()=> setSelectedPokemon(pokemon)}/>
                            ))
                        ) 
                        : 
                        (
                            <div className="text-center my-5" style={{minHeight:"50vh"}}>
                                <h4 className="text-light fw-bold fs-4">No Pokemon matches your search.</h4>
                                <button className="btn btn-outline-light mt-2" onClick={handleHomeClick}>Clear Filters</button>
                            </div>
                        )}
                    </div>

                    {totalCount>20&&(
                        <Pagination offset={offset} setOffset={setOffset} totalPages={totalPages}/>
                    )}
                </>
            )}

            {selectedPokemon&&(
                <PokemonModal pokemon={selectedPokemon} closeModal={()=>setSelectedPokemon(null)}/>
            )}
        </div>
    );
};

export default Home;