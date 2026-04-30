import React from "react";

const Filter=({selectedType,setSelectedType})=>{

  const pokemonTypes = ["fire","water","grass","bug","normal","poison"];

  return (
    <select className="form-select text-light form-select-lg shadow-sm text-capitalize bg-transparent" value={selectedType} onChange={(e)=>setSelectedType(e.target.value)} style={{border:"2px solid white"}}>
      <option className="text-dark" value="">All types</option>
      {pokemonTypes.map((type)=>(
        <option className="bg-dark text-light" key={type} value={type}>
          {type}
        </option>
      ))}
    </select>
  );
};

export default Filter;