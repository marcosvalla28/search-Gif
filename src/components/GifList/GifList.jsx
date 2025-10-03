import React from 'react'
import GifCard from '../GiftCard/GifCard'
import './GifList.css'

function GifList({gifs}) {

  if (gifs.length === 0) {
    return <p className='no-results'> No hay resultados. Intenta con otra palabra 🙈</p>
  }


  return (
    <div className='gif-list'>
        {
          gifs.map((gif) => (
            <GifCard key={gif.id} gif={gif}/>
          ))
        }
      
    </div>
  )
}

export default GifList
