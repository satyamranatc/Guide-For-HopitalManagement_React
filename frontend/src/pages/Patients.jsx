import React,{useState,useEffect} from 'react'
import axios from "axios"

export default function Patients() {
    let [Patients,setPatients]= useState([])
    let [loading,setLoading]= useState(true)

    useEffect(()=>{
        axios.get("http://localhost:5000/Patients")
        .then((res)=>{
            setPatients(res.data)
            setLoading(false)
        })
    },[])

  return (
    <div>
        <div id="HeroSection">
            <h1>Patients</h1>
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
                Patients.map((Patient)=>{
                    return(
                        <div>
                            <h1>{Patient.name}</h1>
                            <p>{Patient.speciality}</p>
                        </div>
                    )
                })
            )
        }
    </div>

    </div>
  )
}
