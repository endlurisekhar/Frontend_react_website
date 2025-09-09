import React from "react";
import { useNavigate } from "react-router-dom";
import img6 from './assets/images/hs.jpg';

function Human(){
    const naviGate = useNavigate();
    const handle = () => {
        naviGate('/')
    }
    return(
        <div className="Department">
                    <h2>Humanities & Sciences:</h2>
                    <img src={img6} width={1000} />
                    <h3>About Department:</h3>
                    <p>The Department of Humanities and Social Sciences is involved in research in teaching in Humanities and Sciences, in addition to having set a vision to integrate human values and social concerns with technical education. The curriculum that is designed under the autonomy envisages a great emphasis for the humanities courses for the versatile development of the students.</p>
                    <p>While offering courses for the benefit of Engineering and Management graduates, the department has developed into a lively center for research and teaching, encompassing programs in the areas of English, Mathematics, Physics, Chemistry and Environmental Sciences.</p>
                    <p>With faculty members pursuing research and teaching in the disciplines of Language, Literature, Applied Mathematics, Engineering Physics, Engineering Chemistry and Environmental Science, the department offers over 21 courses which are oriented towards inclusive growth of students across disciplines. The courses combine skills development through well-set syllabus and innovation in both teaching and learning.</p>
                    <p>One of the notable achievements in recent years has been the expansion in research activities and exchanges of ideas, facilitated by the constant surge of discussions, consultations and publications in esteemed and high impact journals.</p>
                    <button onClick={handle} className="btn btn-primary">Back to home</button>
        
                </div>
    )
}
export default Human;