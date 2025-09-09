import React from "react";
import myVideo from './assets/vedios/New-1.mp4';
import img1 from './assets/images/cse.jpg';
import img2 from './assets/images/civil.webp';
import img3 from './assets/images/eee.jpg';
import img4 from './assets/images/ai.png';
import img5 from './assets/images/ece.jpg';
import img6 from './assets/images/hs.jpg';
import img7 from './assets/images/mec.jpg';
import img8 from './assets/images/mca.jpg';
import img9 from './assets/images/mba.webp';
import img from './assets/images/gangi-reddy.jpg'
import { Link } from "react-router-dom";


function Home() {
    return (
        <>
            <section className="container-fluid mb-5 ">
                <div className="aits-one">
                    <h2>Welcome to AITS Autonomus:</h2>
                    <video width="1250" controls>
                        <source src={myVideo} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>
            </section>
            <section className="parent-sub m-3 p-4">

                <div className="row">
                    <div className="col-md-9">
                        <h3>Welcome to AITS Rajampet<br />Autonomous</h3>
                        <p>Annamacharya Institute of Technology & Sciences, Rajampet is an AUTONOMOUS institution and is affiliated to JNTU, Anantapur. The institute was started in the year 1998 under the auspices of Annamacharya Educational Trust in picturesque surrounding on a spacious 30 acre campus near Tallapaka, the birth place of Annamacharya, the renowned saint poet.</p>
                        <p>The Institute is well located on Hyderabad – Chennai Highway.</p>
                        <p>Sri. C. Gangi Reddy garu, Hon’ Secretary of Annamacharya Educational Trust. He was born in the year 1954 to Choppa Narayana Reddy and Choppa Rajamma, a farmers family in Siddulapally, very close to Thallapaka the birth place of saint poet Annamacharya.</p>
                    </div>
                    <div className="col-md-3 p-2 aits">
                        <img src={img} />
                    </div>
                </div>

            </section>
            <div className="parent-main">
                <h2>Departments</h2>

                <section className="parent">

                    <div className="container-fluid">
                        <div className=" row">

                            <div className="card engineering col-md-3 m-3  p-4">
                                <Link to="/cse" style={{ textDecoration: "none", color: "inherit" }}>
                                    <img src={img1} width={360} />
                                    <h5>Computer Science & Engineering</h5>
                                    <p>To offer advanced subjects in a flexible curriculum which will evolve our graduates</p>
                                </Link>
                            </div>

                            <div className="card engineering col-md-3 m-3 p-4">
                                <Link to="/civil" style={{ textDecoration: "none", color: "inherit" }}>
                                    <img src={img2} width={360} />
                                    <h5>Civil Engineering</h5>
                                    <p>To offer advanced subjects in a flexible curriculum which will evolve our graduates</p>
                                </Link>
                            </div>

                            <div className="card engineering col-md-3 m-3  p-4">
                                <Link to="/eee" style={{ textDecoration: "none", color: "inherit" }}>
                                    <img src={img3} width={360} />
                                    <h5>Electrical & Electronics Engineering</h5>
                                    <p>To offer advanced subjects in a flexible curriculum which will evolve our graduates</p>
                                </Link>
                            </div>

                        </div>
                    </div>
                </section>
                <section className="parent">
                    <div className="container-fluid mt-1">
                        <div className="row">

                            <div className="card  engineering col-md-3 m-3  p-4">
                                <Link to="/ai" style={{ textDecoration: "none", color: "inherit" }}>
                                    <img src={img4} width={280} />
                                    <h5>Artificial intelligance</h5>
                                    <p>To offer advanced subjects in a flexible curriculum which will evolve our graduates</p>
                                </Link>
                            </div>

                            <div className="card engineering col-md-3 m-3 p-4">
                                <Link to="/ece" style={{ textDecoration: "none", color: "inherit" }}>
                                    <img src={img5} width={280} />
                                    <h5>Communication Engineering</h5>
                                    <p>To offer advanced subjects in a flexible curriculum which will evolve our graduates</p>
                                </Link>
                            </div>

                            <div className="card engineering col-md-3 m-3  p-4">
                                <Link to="/hs" style={{ textDecoration: "none", color: "inherit" }}>
                                    <img src={img6} width={280} />
                                    <h5>Humanities & sciences</h5>
                                    <p>To offer advanced subjects in a flexible curriculum which will evolve our graduates</p>
                                </Link>
                            </div>

                        </div>
                    </div>
                </section>
                <section className="parent">
                    <div className="container-fluid mt-1">
                        <div className="row">

                            <div className="card engineering col-md-3 m-3 p-4">
                                <Link to="/mech" style={{ textDecoration: "none", color: "inherit" }}>
                                    <img src={img7} width={360} />
                                    <h5>Mechanical Engineering</h5>
                                    <p>To offer advanced subjects in a flexible curriculum which will evolve our graduates</p>
                                </Link>
                            </div>

                            <div className="card engineering col-md-3 m-3 p-4">
                                <Link to="/mca" style={{ textDecoration: "none", color: "inherit" }}>
                                    <img src={img8} width={360} />
                                    <h5>Master of Computer Applications</h5>
                                    <p>To offer advanced subjects in a flexible curriculum which will evolve our graduates</p>
                                </Link>
                            </div>

                            <div className="card engineering col-md-3 m-3  p-4">
                                <Link to="/mba" style={{ textDecoration: "none", color: "inherit" }}>
                                    <img src={img9} width={360} />
                                    <h5>Master of Business Administration</h5>
                                    <p>To offer advanced subjects in a flexible curriculum which will evolve our graduates</p>
                                </Link>
                            </div>

                        </div>
                    </div>

                </section >
            </div>
            <footer className="footer">
                <div className="row p-3">
                    <div className="col-md-4 p-3">
                        <h6>Annamacharya Insitute of Technology & Sciences<br/>
                            Thallapaka Panchayat, New Boyanapalli<br/>
                            Rajampet, Kadapa Dist. Andhra Pradesh</h6>
                    </div>
                    <div className="col-md-4 p-3">
                        <h6>Security Office :08565 251881<br/>
                            Office :08565 251863</h6>
                    </div>
                    <div className="footer-one col-md-4">

                    </div>
                </div>
                <div className="footer-main">
                    <p>© 2018 Annamacharya Institute of Technology & Sciences. All Rights Reserved. | Privacy Policy| Refund Cancellation Policy</p>
                </div>

            </footer>
        </>
    );
}
export default Home;