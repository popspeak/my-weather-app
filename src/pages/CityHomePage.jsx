import { useState , useEffect} from "react";

function CityHomePage(){

    const [cityWeather, setCityWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const ApiKey= import.meta.env.VITE_WEATHER_KEY

    useEffect(()=> {
        async function getCityWeather(){
            setLoading(true)
            setError(null)

            try{
                const response = await fetch (`https://api.openweathermap.org/data/2.5/weather?lat=18.52&lon=73.86&appid=${ApiKey}`)
                if (!response.ok) throw new Error("Something went wrong" )
                const data = await response.json();
                setCityWeather(data);
                console.log(data);

            }catch(err){
                setError(err.message)

            }finally{
                setLoading(false)

            }


        } getCityWeather()
    },[])
    if(loading) return <p>Loading..</p>
    if (error) return <p>{error}</p>
    if (!cityWeather) return <p>No info found</p>

    return (
        <>
        <p>Name: {cityWeather.name}</p>
        <p>Temperature: {cityWeather.main.temp}</p>
        <p>Feels Like: {cityWeather.main.feels_like}</p>
        <p>Max Temperature: {cityWeather.main.temp_max}</p>
        <p>Min Temperature: {cityWeather.main.temp_min}</p>
        </>
    )



}
export default CityHomePage;