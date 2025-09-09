import React from "react";
import img1 from './assets/images/cse.jpg'
import { useNavigate } from "react-router-dom";

function Cse() {
    const naviGate = useNavigate();
    const handle = () => {
        naviGate('/')
    }
    return (
        <div className="Department">
            <h2>Computer Science & Engineering:</h2>
            <img src={img1} width={1000} />
            <h3>About Department:</h3>
            <p>✨ Smart Description (CSE – AITS Rajampet):<br />

                The Department of Computer Science and Engineering (CSE) at Annamacharya Institute of Technology & Sciences, Rajampet (Autonomous), established in 1998, has grown from an intake of 40 to 240 students, producing 21 successful batches of graduates.

                Headed by Dr. M. Subba Rao, Professor & Dean of Student Affairs, the department boasts highly qualified faculty, advanced infrastructure with 7 modern labs and 400+ high-end systems, and strong industry collaborations for internships, guest lectures, and workshops.</p>

            <p>Department tailors industry required computer professionals to bridge the technological gap between Academia and Industry. It instigates latest innovations in new era of the world of computer science and faculty enthusiastically involves in imparting programming roots of various technologies. Computer science and engineering comprises of total seven computer labs with more than 400 high end systems with software’s recommended by JNTUA and AICTE.</p>
            <p>The teaching staff members are dedicated and determined to learn new things and never hesitate to give their best all the time. All the computers in computer centers are connected via LAN. The Department collaborated with Premier IT Industries for providing Internships, Guest Lectures and Workshops on Cutting Edge Technologies to the students.</p>
            <p>The main Objective of the Department is to produce matured engineering graduates with strong moral and professional convictions, interdisciplinary research capabilities and brace themselves for working in the industry. For making students to undertake the challenging tasks intellectually, socially and technically The Department is having industry ready curriculum with strong basics in the core Computer science and engineering Subjects.</p>
            <button onClick={handle} className="btn btn-primary">Back to home</button>
        </div>
    )
}
export default Cse;