import React from "react";
import { useNavigate } from "react-router-dom";
import img5 from './assets/images/ece.jpg';

function Communication(){
    const naviGate = useNavigate();
    const handle = () => {
        naviGate('/')
    }
    return(
        <div className="Department">
                    <h2>Electronics & Communication Engineering:</h2>
                    <img src={img5} width={1000} />
                    <h3>About Department:</h3>
                    <p>Since its inception in 1998, the Department of Electronics and Communication Engineering has played a critical role in developing quality engineers. To meet the ever-changing requirements of technical excellence in all Electronics and Communication Engineering fields, such as VLSI Design, Embedded Systems, Telecommunications, Signal Processing, and so on, the department offers one undergraduate programme and one postgraduate programme. The undergraduate programme (B. Tech) has an intake of 240 students. The department also provides a Postgraduate programme with an Embedded Systems (ES) specialization, with an intake of 18 students.</p>
                    <p>The Department is led by Dr. CH. Nagaraju, who has extensive teaching experience and is effectively supported by a highly qualified faculty with unparalleled knowledge in their area. There are 5 Professors, 10 Associate Professors, and 31 Assistant Professors in the Department.</p>
                    <p>Considering the tremendous potential and need for new communication technologies, the department strives to provide its students with the most up-to-date information. The department offers well-stocked labs with various contemporary equipment and unique software packages to help students keep up with rapidly evolving technology.</p>
                    <button onClick={handle} className="btn btn-primary">Back to home</button>
        
                </div>
    )
}
export default Communication;