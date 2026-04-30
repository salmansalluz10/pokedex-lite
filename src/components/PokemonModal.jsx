import React,{useEffect,useRef} from "react";

const PokemonModal=({pokemon,closeModal})=>{
  const modalRef = useRef(null);

  useEffect(()=>{
    const modalElement = modalRef.current;
    const bsModal = new window.bootstrap.Modal(modalElement);
    bsModal.show();

    const handleHidden=()=>closeModal();

    modalElement.addEventListener('hidden.bs.modal', handleHidden);

    return()=>{
      modalElement.removeEventListener('hidden.bs.modal',handleHidden);
      bsModal.hide();
      document.querySelectorAll('.modal-backdrop').forEach(el=>el.remove());
      document.body.style.overflow='auto';
    };
  },[closeModal]);

  const getStat=(name)=>pokemon.stats.find(s=>s.stat.name===name)?.base_stat||0;

  return (
    <div className="modal" id="exampleModal" ref={modalRef} tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow">
          <div className="modal-header">
            <h5 className="modal-title text-capitalize fw-bold">{pokemon.name}</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>

          <div className="modal-body text-center">
            <img src={pokemon.sprites.other["official-artwork"].front_default} alt={pokemon.name} className="img-fluid mb-3" style={{ maxHeight: '180px' }}/>

            <ul className="list-group list-group-flush text-start mb-3">
              <li className="list-group-item d-flex justify-content-between">
                <span>❤️ HP</span>
                <span className="fw-bold">{getStat('hp')}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <span>⚔️ Attack</span>
                <span className="fw-bold">{getStat('attack')}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <span>✨ Abilities</span>
                <span className="text-capitalize fw-bold">
                  {pokemon.abilities.map(a=>a.ability.name).join(", ")}
                </span>
              </li>
            </ul>

            <div className="d-flex justify-content-around bg-light p-2 rounded">
                <div><small className="fw-bold">Height</small><br/>{pokemon.height}m</div>
                <div><small className="fw-bold">Weight</small><br/>{pokemon.weight}kg</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PokemonModal;