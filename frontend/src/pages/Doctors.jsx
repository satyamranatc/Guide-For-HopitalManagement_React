import React,{useState,useEffect} from 'react'
import axios from "axios"

export default function Doctors() {
    let [doctors,setDoctors]= useState([])
    let [loading,setLoading]= useState(true)

    useEffect(()=>{
        axios.get("http://localhost:5000/doctors")
        .then((res)=>{
            setDoctors(res.data)
            setLoading(false)
        })
    },[])

  return (
    <div>
        <div id="HeroSection">
            <h1>Doctors</h1>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
        </div>

    <div>
        {
            loading?(
                <h1>Loading...</h1>
            ):
            (
                doctors.map((doctor)=>{
                    return(
                        <div>
                            <img src={doctor.image} alt="" />
                            <h1>{doctor.name}</h1>
                            <p>{doctor.speciality}</p>
                            <Link  to={`/doctors/${doctor._id}/details`} >Know More</Link>
                        </div>
                    )
                })
            )
        }
    </div>

    </div>
  )
}
