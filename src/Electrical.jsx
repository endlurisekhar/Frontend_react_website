import React from "react";
import { useNavigate } from "react-router-dom";
import img3 from './assets/images/eee.jpg';

function Electrical() {
    const naviGate = useNavigate();
    const handle = () => {
        naviGate('/')
    }
    return (
        <div className="Department">
            <h2>Electrical & Electronics Engineering:</h2>
            <img src={img3} width={1000} />
            <h3>About Department:</h3>
            <p>The Department of Electrical and Electronics Engineering was established in the year 1998 with an intake of 40 students, and increased to 60,120 and 180 subsequently. So far, 17-batches have been graduated successfully.</p>
            <p>The Department is headed by Dr. M. Padma Lalitha, Professor, who is actively monitoring the activities of the department. She is having more than 19 years of teaching experience.</p>
            <p>The Department is facilitated with highly qualified, committed and expert faculty members. As a part of the academic plan, the department is making several plans to conduct International conference, National conference, FDPs, Guest lectures, Seminars, Inplant training, Industrial visit and Internship training for student’s development, organized with industrial collaboration.</p>
            <p>The department is endowed with well equipped Laboratories that cater to the standards specified by the Jawaharlal Nehru Technological University, Anantapur as well as to architect the learning experience of Students.</p>
            <button onClick={handle} className="btn btn-primary">Back to home</button>

        </div>
    )
}
export default Electrical;