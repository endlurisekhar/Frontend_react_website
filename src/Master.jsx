import React from "react";
import { useNavigate } from "react-router-dom";
import img8 from './assets/images/mca.jpg';

function Master(){
    const naviGate = useNavigate();
    const handle = () => {
        naviGate('/')
    }
    return(
        <div className="Department">
                    <h2>Master of Computer Applications:</h2>
                    <img src={img8} width={1000} />
                    <h3>About Department:</h3>
                    <p>The Department of MCA was established in the academic year 2008-09 with the intake of 60 and now it has reached 180 affiliated to Jawaharlal Nehru Technological University Anantapur, Anantapur. It strives hard to develop world class, self disciplined computer professionals who will be responsible for uplifting the economical status of our Nation and humanity.</p>
                    <p>To become globally prominent and significant in the areas of academics and research keeping the aim of developing competitive professionals to serve the society and to light on the needs of ever changing software industry.</p>
                    <button onClick={handle} className="btn btn-primary">Back to home</button>
        
                </div>
    )
}
export default Master;