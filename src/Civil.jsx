import React from "react";
import { useNavigate } from "react-router-dom";
import img2 from './assets/images/civil.webp';

function Civil() {
    const naviGate = useNavigate();
    const handle = () => {
        naviGate('/')
    }
    return (
        <div className="Department">
            <h2>Civil Engineering:</h2>
            <img src={img2} width={1000} />
            <h3>About Department:</h3>
            <p>The Department of Civil Engineering at Annamacharya University, Rajampet, was established in 2012 and has since evolved into one of the institution's primary engineering departments. It offers a Bachelor of Technology (B. Tech.) in Civil Engineering, a Master of Technology (M. Tech.) in Structural Engineering, and Ph.D. programs in key research areas.</p>
            <p>The department emphasizes a deep understanding of fundamental concepts, fostering creativity to address Civil Engineering challenges, and developing analytical skills to solve interdisciplinary problems. Our dedicated team of experienced and qualified faculty members excels in teaching and research, contributing significantly to the field.</p>
            <p>Our state-of-the-art laboratories cover a wide range of specializations, including Survey & Construction Engineering, Structural Engineering, Geotechnical & Transportation Engineering, and Environmental & Water Resources Engineering. The department also undertakes consultancy work in collaboration with industry and government authorities, and organizes workshops, conferences, seminars, and symposia to foster professional interaction.</p>
            <p>The department is actively engaged in research focusing on structural engineering, transportation engineering, geotechnical engineering, and environmental and water resource engineering. We encourage students to participate in research activities, providing them with hands-on experience in tackling real-world engineering problems.</p>
            <p>Overall, the Department of Civil Engineering contributes significantly to the advancement of Civil Engineering activities in the country and supports national progress. With its multifaceted faculty, the department maintains strong links with academic and research institutions nationwide, focusing on teaching, student activities, research, and consultancy.</p>
            <button onClick={handle} className="btn btn-primary">Back to home</button>

        </div>
    )
}
export default Civil;