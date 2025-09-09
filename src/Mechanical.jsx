import React from "react";
import { useNavigate } from "react-router-dom";
import img7 from './assets/images/mec.jpg';

function Mechanical(){
    const naviGate = useNavigate();
    const handle = () => {
        naviGate('/')
    }
    return(
        <div className="Department">
                    <h2>Mechanical Engineering:</h2>
                    <img src={img7} width={1000} />
                    <h3>About Department:</h3>
                    <p>Established in 1998, the Department of Mechanical Engineering (ME) at our institute has evolved alongside the institution itself, showcasing remarkable growth over the years. Currently, our department boasts a robust team comprising 33 dedicated full-time faculty members, supported by 11 staff members. We take pride in nurturing a vibrant academic community, with 327 B.Tech. students spanning across all four years and 2 students enrolled in the M.Tech. (Machine Design) program.</p>
                    <p>Distinguished as a Recognized Research Centre (RRC) under JNTUA, Anantapuramu, our department has ‘4 Recognized Supervisors’ and the department provides a conducive environment for scholars pursuing full-time Ph.D. in Mechanical Engineering with High-Temperature Muffle furnace 14000C (Programmable), Vacuum Hot Air Oven, Mechanical Stirrer, DLP 3D printer, etc… in a dedicated research laboratory.</p>
                    <p>In addition to academic prowess, we house 14 state-of-the-art technical laboratories and collaborations with industry leaders have resulted in the establishment of skill development labs, such as the “APSSDC-Siemens Manufacturing – CNC lab, Manufacturing – Welding Lab, Automotive 2 – Wheeler, 4 – wheeler Lab and Agro-Machinery Lab”, as well as the APSSDC-Dassault Systems 3D Experience Center. Further strengthening our ties with the industry, the department, in partnership with Indo-European Skilling Centers for Mechatronics & Industrial Robotics, hosts the ARC (Applied Robot Control) Laboratory.</p>
                    <p>Our dynamic faculty members are actively involved in teaching, research, and consultancy projects, with a collective publication of approximately 135 technical papers across various journals and conferences over the past decade. A testament to our commitment to excellence, faculty members have successfully secured and completed research projects funded by both the public and private sectors.</p>
                    <p>We prioritize the quality of education, continuously updating the undergraduate curriculum and syllabus every two years to align with emerging trends, skills, and industry requirements.</p>
                    <p>This dedication to excellence is reflected in our student's success, as a majority of them secure placements in diverse industries each year, earning opportunities in esteemed organizations. With a focus on making our students job-ready, the Department of Mechanical Engineering stands as a beacon of innovation and academic achievement.</p>
                    <button onClick={handle} className="btn btn-primary">Back to home</button>
        
                </div>
    )
}
export default Mechanical;