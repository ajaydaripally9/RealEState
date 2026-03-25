import axios from 'axios';
import React, { useEffect } from 'react';
function Car() {
    useEffect(() => {
        let fetchCar = async () => {
            let api = "https:anuragapi.vercel.app/api/cars";
            let response = await axios.get(api);

            console.log(response.data);
        }
        fetchdata();
    }
    )
    return (
        <div>
            <h1>Car</h1>
        </div>
    )

}