import React from "react";
import { useNavigate } from "react-router-dom";
import img9 from './assets/images/mba1.jpg';

function Business(){
    const naviGate = useNavigate();
    const handle = () => {
        naviGate('/')
    }
    return(
        <div className="Department">
                    <h2>Master of Business Administration:</h2>
                    <img src={img9} width={1000} />
                    <h3>About Department:</h3>
                    <p>The Department offers a full time Post Graduate M.B.A. programme affiliated to JNTUA, Anantapur governed by AICTE. The MBA programme has started in the year 2008 with excellent infrastructure and an environment that is conducive for learning. It has been a hub of innovative activities and is constantly on the lookout for the opportunities to collaborate with the industry as well as the educational institutions around the globe. It takes pride in its professional and high qualified faculty, modern infrastructure, technology and resources – be it in the fields of Human Resource Management, Marketing, Finance and Systems.</p>
                    <p>The Department has obtained UGC-Autonomous Status in the year 2011 and is running the Management programme successfully, with intake of 120 students. The College Academic Council, Board of Studies of the department strive to provide quality education and most advanced curriculum and syllabus to make the students industry ready and excel in the contemporary business world.</p>
                    
                    <button onClick={handle} className="btn btn-primary">Back to home</button>
        
                </div>
    )
}
export default Business;