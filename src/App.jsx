import { useEffect, useState } from 'react';
import './App.css'
import GifList from './components/GifList/GifList';

function App() {
/* 01- ESTADO PARA LA BUSQUEDA DEL USUARIO */
const [query, setQuery] = useState("Sheldon");


/* 02- ESTADO PARA LOS GIF */
const [gifs, setGifs] = useState([]);


/* 03- USEEFFECT PARA HACER EL DETCH A LA API CON MI APIKEY + LA PALABRA QUE INGRESE EL USUARIO */
useEffect(() => {
  
  if (!query) return

  const fetchGifs = async () => {
    try {
      const apiKey = import.meta.env.VITE_GIPHY_API_KEY;
      const url = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${query}&limit=20`;
      const response = await fetch(url);
      const data = await response.json();

      setGifs(data.data);//GUARDAMOS EL ARRAY DE GIFS EN EL ESTADO
    } catch (error) {
      console.error("Error al obtener los Gifs: ", error)
    }
  }
  fetchGifs();

}, [query]);//SE VA A DISPARAR CADA VEZ QUE CAMBIA QUERY



/* 04- FUNCION QUE SE ENCARGUE DE MANEJAR EL SUBMIT */
const handleSubmit = (e) => {
        e.preventDefault();
        const searchValue = e.target.elements.search.value.trim();
        if (searchValue) {
          setQuery(searchValue);
          e.target.reset();
        }
}

  return (
    <div className='App'>
      <h1>Buscador de Gifs 😜</h1>

      <form className='search-form' onSubmit={handleSubmit}>
        <input 
        type="text"
        name='search'
        placeholder='Buscar Gif...'
        className='search-input'
        />
        <button type='submit' className='search-btn'>
          Buscar 🔍
        </button>
      </form>

{/* PASAR LOS GIFT COMO PROPS */}
<GifList gifs={gifs}/>

    </div>
  )
}

export default App
