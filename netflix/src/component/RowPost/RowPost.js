import React, { useEffect, useState } from 'react'
import './RowPost.css'
import axios from '../../axios'
import YouTube from 'react-youtube'
import { imageUrl, API_KEY } from '../../constants/constant'
function RowPost(props) {
  const [movie, setMovie] = useState([])
  const [uTubeUrlId, setUTubeUrlId] = useState('');
  useEffect(() => {
    axios.get(props.url).then((response) => {
      // console.log(response.data.results);
      setMovie(response.data.results)
    }).catch((err) => {
      console.log(err);
    })
  },)

  const opts = {
    height: '390',
    width: '100%',
    playerVars: {
      // https://developers.google.com/youtube/player_parameters
      autoplay: 0,
    },
  };

  const handleMovie = function (id) {
    console.log(id);
    axios.get(`movie/${id}/videos?api_key=${API_KEY}&language=en-US`).then((response) => {
      console.log(response.data);
      if (response.data.results.length !== 0) {
        setUTubeUrlId(response.data.results[0]);
      }
    })
  }
  return (
    <div className='row-posters'>
      <h2>{props.title}</h2>
      <div className="posters">
        {
          movie.map((obj) => {
            return (
              <img onClick={() => handleMovie(obj.id)} className={props.isSmall ? 'small-poster' : 'img-poster'} src={`${movie ? imageUrl + obj.backdrop_path : ""}}`} alt="" />
            )
          })

        }

      </div>
      {uTubeUrlId && <YouTube opts={opts} videoId={uTubeUrlId.key} />}
    </div>
  )
}

export default RowPost