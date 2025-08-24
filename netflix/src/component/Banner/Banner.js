import React, { useEffect } from 'react'
import axios from '../../axios'
import { API_KEY } from '../../constants/constant'
import './Banner.css'
import { useState } from 'react'
import { imageUrl } from '../../constants/constant'
function Banner() {
  const [movie, setMovie] = useState();

  useEffect(() => {
    axios.get(`trending/all/week?api_key=${API_KEY}&language=en-US`).then((response) => {
      let val = Math.floor(Math.random() * 10);
      console.log(val);
      setMovie(response.data.results[val]);
    })
  }, [])

  return (
    <div style={{ backgroundImage: `url(${movie ? imageUrl + movie.backdrop_path : ""})` }} className='banner'>
      <div className="content">
        <h1 className="title">{movie ? movie.title : ""}</h1>
        <div className="banner-buttons">
          <button className="button">Play</button>
          <button className="button">My list</button>
        </div>
        <h2 className="description">{movie ? movie.overview : ""}</h2>
      </div>
      <div className="fade-bottom"></div>
    </div>
  )
}

export default Banner