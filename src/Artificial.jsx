import React from "react";
import { useNavigate } from "react-router-dom";
import img4 from './assets/images/ai.png';

function Artificial(){
    const naviGate = useNavigate();
    const handle = () => {
        naviGate('/')
    }
    return(
        <div className="Department">
                    <h2>Artificial Intelligence & Data Science:</h2>
                    <img src={img4} width={1000} />
                    <h3>About Department:</h3>
                    <p>Artificial Intelligence and Data Science (AI&DS) is a new, exponentially emerging field which consists of a set of tools and techniques used to extract useful information from data. AI&DS is a fast growing discipline and is full of rigorous practical analysis. The demand for undergraduates in AI and DS has experienced an increasing demand in the Global market over the last few years. Building human-level thought processes through the creation of artificial intelligence (AI) is the state-of-the-art in Computer Science. Intelligent machines are influenced by emerging technologies, smart devices, sensors, computing power, faster data processing, huge storage and human-machine interaction capabilities. Data Science (DS) is an interdisciplinary field with the ability to extract knowledge/insights from data - be it structured, unstructured, or semi-structured data. AI with DS, is in demand with the extensive usage of smart phones, innovations in social media, online banking, etc.., and more efficient and powerful solutions to smart environments including Internet of Things and Industry 4.0. AI and DS delivers data driven solution using computational principles, methods and systems for extracting knowledge from data and modern computational systems that demonstrate capabilities of perception, reasoning, learning and action that are typical of human intelligence.</p>
                    <p>B.Tech. Artificial Intelligence and Data Science programme kick-starts, in our College, from the academic year 2020 – 21 with a vision to build the intellectual capital of the society through research-based education, creating new knowledge and innovations. AI and DS course aims to indulge knowledge in not only the core technologies such as artificial intelligence, data warehousing, data mining and data modelling and also make ready students expertise in thrust areas such as machine learning and big data analytics. Students with this course can gain thorough knowledge in: Intelligent Systems, Machine Learning, Deep Learning, Reinforcement Learning, Natural Language Processing, Text Technologies for Data Science, Data Analytics and Mining, Big Data Management, Data Visualization, Bayesian Data Analysis, Probabilistic Modeling and Reasoning, Cloud Technologies, Internet of Things, Statistical Learning and visualization skills.</p>
                    <p>This graduate program has a comprehensive coverage of applied mathematics used in data science and artificial intelligence while preparing the students to analyze, design and experiment solutions to problems. The curriculum targets technical and design skills, AI knowledge, and competencies needed to master strategic analytical methods and tools, and data management, with the objective of creating innovative strategies to solve challenging real-world problems.</p>
                    <p>Career opportunities in Artificial Intelligence and Data Science are Data Scientist, Knowledge Engineer, Data Engineer, Business Analyst, Data Analyst, Business Intelligence Engineer and Research Scientist.</p>
                    <p>The faculty members are highly motivated and devoted in delivering the highest quality professional education to students, and strive to excel in their research areas.</p>
                    <button onClick={handle} className="btn btn-primary">Back to home</button>
        
                </div>
    )
}
export default Artificial;