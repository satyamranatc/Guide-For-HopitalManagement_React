import React,{useEffect,useState} from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
export default function DoctorDetails() {
    let {id} = useParams()
    let [doctor,setDoctor]= useState([])
    useEffect(()=>{
        axios.get(`http://localhost:5000/doctors/${id}`)
        .then((res)=>{
            setDoctor(res.data)
            console.log(res.data)
        })
    })

    async function handleSubmit(e) {
        e.preventDefault()
        let data = {
            name:e.target[0].value,
            age:e.target[1].value,
            desc:e.target[2].value,
            date:e.target[3].value,
            time:e.target[4].value,
        }
        await axios.post(`http://localhost:5000/appointments/${id}`,data)
        .then((res)=>{
            console.log(res.data)
        })
    }
  return (
    <div>
        <div id="HeroSection">
            <h1>Doctor Details</h1>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
        </div>
        <div id="DoctorCard">
            <img src={doctor.image} alt="" />
            <h1>{doctor.name}</h1>
            <p>{doctor.specialization}</p>
            <p>{doctor.description}</p>
            <p>{doctor.experience}</p>
            <p>{doctor.fees}</p>
            <p>{doctor.email}</p>
            <p>{doctor.phone}</p>
            <p>{doctor.address}</p>
            <p>{doctor.city}</p>
            <p>{doctor.education}</p>
            <form onSubmit={handleSubmit} >
                <input type="text" placeholder='Patient Name:' />
                <input type="number" placeholder='Patient Age:' />
                <textarea placeholder='Desc: '></textarea>
                <input type="date" placeholder='Date' />
                <input type="time" placeholder='Time' />
                <button>Book Appointment</button>

            </form>


        </div>
    </div>
  )
}
