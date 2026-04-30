import React from "react";

const Pagination = ({offset,setOffset,totalPages})=>{
  const currentPage = offset/20+1;

  return (
    <div className="d-flex justify-content-center align-items-center mt-4 gap-3">
      
      <button className="btn btn-dark fw-bold" disabled={offset === 0} onClick={()=>setOffset(offset -20)}
      ><i class="fa-solid fa-angles-left"></i>
      </button>

      <span className="fw-bold text-light">
        {currentPage}/{totalPages}
      </span>

      <button className="btn btn-dark fw-bold" disabled={currentPage === totalPages} onClick={()=>setOffset(offset+20)}
      ><i class="fa-solid fa-angles-right"></i>
      </button>

    </div>
  );
};

export default Pagination;