import React from 'react'
import poke from '../assets/poke.jpg'
import { useNavigate } from 'react-router-dom'


const LandingPage=()=>{

    const navigate = useNavigate()

  return(
    <>
    <div className='d-flex justify-content-center align-items-center w-100 p-3' style={{minHeight:"100vh", backgroundImage:`linear-gradient(rgba(0,0,0,0.5)), url(${poke})`,backgroundSize:"cover", backgroundPosition:"center"}}>

        <div className='p-2 shadow text-light text-center fw-bold d-flex flex-column flex-wrap justify-content-center align-items-center mt-5'>
            <h1 className='text-light text-center fw-bold display-1'>Welcome to Pokedex Lite</h1>
            <p>Catch Your fav Pokemon <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Pok%C3%A9_Ball_icon.svg/960px-Pok%C3%A9_Ball_icon.svg.png" alt="ball" width={"30px"} className="mb-1 ms-2 poke-btn" /></p>
            <button className='btn btn-light fw-bold button-start'onClick={()=>navigate('/home')}>Let's Go <i class="fa-solid fa-arrow-right"></i></button>
        </div>

    </div>
    </>
  )
}

export default LandingPage