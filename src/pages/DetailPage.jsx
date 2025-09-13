import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function DetailPage(){
  const params = useParams()
  const [item, setItem] = useState(null)
  
  const fetchData = async () => {
    const url = `https://api.themoviedb.org/3/${params.type}/${params.id}`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer ' + import.meta.env.VITE_TMDB_TOKEN
      }
    };

    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        console.log(data);
        
        setItem(data)
      } else {
        throw new Error(response.status)
      }
    } catch(err){
      toast.error('Some error ocurred, please try again later')
    }
  }

  useEffect(()=>{
    fetchData()
  }, [params])

  if (!item) return null

  return (
    <h1>{item.title}</h1>
  )

}