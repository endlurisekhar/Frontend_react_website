import React from "react";
import img from './assets/images/campus.jpg'
import img1 from './assets/images/hyderabad.jpg'
import img2 from './assets/images/kadapa.webp'
import img3 from './assets/images/rajampet.jpg'
import img4 from './assets/images/tirupati.jpg'

function About() {
    
    return (
        <>
        <div className="parent-sub m-3 p-4">

            <div className="row">
                <div className="col-md-12">
                    <div className="row">
                        <div className="col-md-9">
                            <h3>About us</h3>
                            <p>Annamacharya Institute of Technology & Sciences, Rajampet is an AUTONOMOUS institution and is affiliated to JNTUA, Anantapuramu. The institute was started in the year 1998 under the auspices of Annamacharya Educational Trust in picturesque surrounding on a spacious 30 acre campus near Tallapaka, the birth place of Annamacharya, the renowned saint poet.</p>
                            <p>Sri. C. Gangi Reddy garu, Hon’ Secretary of Annamacharya Educational Trust. He was born in the year 1954 to Choppa Narayana Reddy and Choppa Rajamma, a farmers family in Siddulapally, very close to Thallapaka the birth place of saint poet Annamacharya. He completed his initial education in Thallapaka and then went to Sri Govindarajaswamy Degree College, Tirupathi where he completed his graduation in B.Com. He got his Post Graduate degree Master of Commerce from Sri Venkateswara University, Tirupati in the year 1977. He completed LLB in 1981 through evening college from Osmania University. He started his official career in the department of agriculture immediately after post graduation through APPSC Hyderabad but having got selected through APPSC Group-II immediately joined as Sub Register in the registration department of AP Government.</p>

                        </div>
                        <div className="col-md-3 p-2 aits">
                            <img src={img} />
                        </div>
                    </div>
                </div>
                <div className="col-md-12">
                    <p>He took a decision to establish the Annamacharya Educational Trust in the year 1997 with a number of his well-wishers as the members of the trust, he himself being the Hon’ Secretary in the educational trust. Established an engineering college by name Annamacharya Institute of Technology and Sciences in the year 1998 at Rajampet, Annamacharya College of Pharmacy in the year 2001, Annamacharya College of Education also in the same year on the Rajampet campus.</p>
                    <p>Annamacharya Institute of Technology and Sciences at Piglipur, Hyderabad was started in the year 2005 and one Engineering college by the same name at Tirupati in the year 2007.</p>
                    <p>Another Engineering college by the same name Annamacharya Institute of Technology and Sciences started at Kadapa in the year 2010.</p>
                    <p>Dr.C.Ramachandra Reddy, a practicing children specialist in Rajampet is the chairman of Annamacharya Educational Trust, the sponsoring organization of the institute. He extends his services as the chief medical officer for AITS.</p>
                </div>
            </div>

        </div>
        <div className="aits-hyd ">
            <h2 style={{color:"green"}}>Sub Branches:</h2>
            <div className="row">
                <div className="col-md-3">
                  <img src={img1}/>
                    <p>Annamacharya Institute of Technology & Sciences,Hyderabad</p>
                </div>
                <div className="col-md-3">
                  <img src={img2} height={160}/>
                    <p>Annamacharya Institute of Technology & Sciences,kadapa</p>
                </div>
                <div className="col-md-3">
                  <img src={img3}/>
                    <p>Annamacharya Institute of Technology & Sciences,Rajampet</p>
                </div>
                <div className="col-md-3">
                  <img src={img4}/>
                    <p>Annamacharya Institute of Technology & Sciences,Tirupathi</p>
                </div>
            </div>
            

        </div>

            </>
    )
}
export default About;