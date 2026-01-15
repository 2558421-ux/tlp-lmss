import React from 'react';
//import "./style.css";
import "./tvet.css";
import Footer from '../components/Footer';

const Tvet = () => {
  return (
    <div>
        <header>
            <h1>List of TVET Colleges and Universities</h1>
        </header>

            {/* TVET Colleges Section */}
            <section id="tvet-colleges">
                <h2>TVET Colleges</h2>

                <div className="province-container">
                    <div className="province">
                        <h3>Gauteng Province</h3>
                        <ul>
                            <li>Central Johannesburg TVET College</li>
                            <li>Ekurhuleni East TVET College</li>
                            <li>Ekurhuleni West TVET College</li>
                            <li>Sedibeng TVET College</li>
                            <li>South West Gauteng TVET College</li>
                            <li>Tshwane North TVET College</li>
                            <li>Tshwane South TVET College</li>
                        </ul>
                    </div>
                    <div className="province">
                        <h3>KwaZulu-Natal Province</h3>
                        <ul>
                            <li>Coastal TVET College</li>
                            <li>Elangeni TVET College</li>
                            <li>Esayidi TVET College</li>
                            <li>Majuba TVET College</li>
                            <li>Mnambithi TVET College</li>
                            <li>Mthashana TVET College</li>
                            <li>Thekwini TVET College</li>
                            <li>Umfolozi TVET College</li>
                            <li>Umgungundlovu TVET College</li>
                        </ul>
                    </div>
            
                <div className="province">
                    <h3>Western Cape province </h3>
                        <ul>
                            <li> Boland TVET College</li>
                            <li> College of Cape Town</li>
                            <li> False Bay College</li>
                            <li> Northlink TVET College</li>
                            <li> South Cape TVET College</li>
                        </ul> 
                </div>
                <div className="province">
                    <h3>Eastern Cape province </h3>
                    <ul>
                        <li> Buffalo City TVET College</li>
                        <li> Eastcape Midlands TVET College</li>
                        <li> Ikhala TVET College</li>
                        <li> Ingwe TVET College</li>
                        <li> King Hintsa TVET College</li>
                        <li> King Sabata Dalindyebo TVET College</li>
                        <li> Lovedale TVET College</li>
                        <li> Port Elizabeth TVET College</li>
                    </ul>
            
                </div>
                <div className="province">
                    <h3>Free State province</h3> 
                <ul>
                    <li> Flavius Mareka TVET College</li>
                    <li> Goldfields TVET College</li>
                    <li> Maluti TVET College</li>
                    <li> Motheo TVET College</li>
                </ul> 
                </div>
                
                
                <div className="province">
                        <h3>Limpopo province </h3>
                        <ul>
                            <li> Capricorn TVET College</li>
                            <li> Lephalale TVET College</li>
                            <li> Letaba TVET College</li>
                            <li> Mopani South East TVET College</li>
                            <li> Sekhukhune TVET College</li>
                            <li> Vhembe TVET College</li>
                            <li> Waterberg TVET College</li>
                        </ul>
                </div>
                
                <div className="province">
                <h3>Mpumalanga province :</h3>
                <ul>
                    <li> Ehlanzeni TVET College</li>
                    <li> Gert Sibande TVET College</li>
                    <li> Nkangala TVET College</li>
                </ul>     
                </div>
                
                <div className="province">
                    <h3>Northern Cape province:</h3>
                <ul>
                    <li> Northern Cape Urban TVET College</li>
                    <li> Northern Cape Rural TVET College</li>
                </ul>    
                </div>
                
                <div className="province">
                    <h3>North West province:</h3>
                <ul>
                    <li> Orbit TVET College</li>
                    <li> Taletso TVET College</li>
                    <li> Vuselela TVET College</li>
                </ul>  
                </div>
                
            </div>
            </section>

            {/* Universities Section */}
            <section id="universities">
                <h2>Universities</h2>

                <div className="university-container"> 
                    <div className="university">
                        <h3>Cape Peninsula University of Technology</h3>
                        <ul>
                            <li>Website: <a href="https://www.cput.ac.za/" target="_blank">www.cput.ac.za</a></li>
                            <li>Call Centre: +27 21 959 6767</li>
                        </ul>
                    </div>
                    <div className="university">
                        <h3>Central University of Technology, Free State</h3>
                        <ul>
                            <li>Website: <a href="https://www.cut.ac.za/" target="_blank">www.cut.ac.za</a></li>
                            <li>Bloemfontein Campus: +27 (0)51 507 3911</li>
                            <li>Welkom Campus: +27 (0)57 910 3500</li>
                        </ul>
                    </div>
                    <div className="university">
                        <h3> Durban University of Technology </h3>
                <ul>
                    <li>Website: <a href="https://www.dut.ac.za/" target="_blank">www.dut.ac.za</a></li>
                    <li>Switchboard: 031 373 2000</li>
                </ul>
                    </div>
                
                    <div className="university">
                        <h3>Mangosuthu University of Technology </h3>
                <ul>
                    <li>Website: <a href="https://www.mut.ac.za/" target="_blank">www.mut.ac.za</a></li>
                    <li>Call Centre : 031 907 7111</li>
                </ul>
                    </div>
                    <div className="university">
                        <h3>Nelson Mandela University </h3>
                <ul>
                    <li>Website: <a href="https://www.mandela.ac.za/" target="_blank">www.mandela.ac.za</a></li>
                    <li>Call Centre : 041-504 1111</li>
                </ul>
                    </div>
                        
                    <div className="university">
                        <h3>North-West University </h3>
                <ul>
                    <li>Website: <a href="https://www.nwu.ac.za/" target="_blank">www.nwu.ac.za</a></li>
                    <li>Call Centre : 0860 169698</li>
                </ul>
                    </div>
                        
                    <div className="university">
                        <h3>Rhodes University </h3>
                <ul>
                    <li>Website: <a href="https://www.ru.ac.za/" target="_blank">www.ru.ac.za</a></li>
                    <li>Call Centre : +27 46 603 8111</li>
                </ul>
                    </div>
                        
                    <div className="university">
                        <h3>Sefako Makgatho Health Sciences University </h3>
                <ul>
                    <li>Website: <a href="https://www.smu.ac.za/" target="_blank">www.smu.ac.za</a></li>
                    <li>Call Centre : (012) 521-4111</li>
                </ul>
                    </div>
                        
                    <div className="university">
                        <h3>Sol Plaatje University </h3>
                <ul>
                    <li>Website: <a href="https://www.spu.ac.za/" target="_blank">www.spu.ac.za</a></li>
                    <li>Call Centre : 053 491 0000</li>
                </ul>
                    </div>
                        
                    <div className="university">
                        <h3>Stellenbosch University </h3>
                <ul>
                    <li>Website: <a href="https://www.sun.ac.za/" target="_blank">www.sun.ac.za</a></li>
                    <li>Call Centre : +27 21 808 911</li>
                </ul>
                    </div>
                        
                    <div className="university">
                        <h3>Tshwane University of Technology </h3>
                <ul>
                    <li>Website: <a href="https://www.tut.ac.za/" target="_blank">www.tut.ac.za</a></li>
                    <li>Call Centre : +27 21 808 911</li>
                </ul>
                    </div>
                        
                    <div className="university">
                        <h3>University of Cape Town </h3>
                <ul>
                    <li>Website: <a href="https://www.uct.ac.za/" target="_blank">www.uct.ac.za</a></li>
                    <li>UCT switchboard: +27 (0)21 650 9111</li>
                </ul>
                    </div>
                        
                    <div className="university">
                        <h3>University of Fort Hare </h3>
                <ul>
                    <li>Website: <a href="https://www.ufh.ac.za/" target="_blank">www.ufh.ac.za</a></li>
                    <li>East London: 043 704 7000</li>
                    <li>Bhisho Campus : 040 608 3407</li>
                    <li>Alice Campus: 040 602 2011</li>
                </ul>
                    </div>
                        
                    <div className="university">
                        <h3>University of Johannesburg </h3>
                <ul>
                    <li>Website: <a href="https://www.uj.ac.za/" target="_blank">www.uj.ac.za</a></li>
                    <li>Call Centre : +27 11 559 4555</li>
                </ul>
                    </div>
                        
                    <div className="university">
                        <h3>University of KwaZulu-Natal </h3>
                <ul>
                    <li>Website: <a href="https://www.ukzn.ac.za/" target="_blank">www.ukzn.ac.za</a></li>
                    <li>DBN: +27 31 260 1111</li>
                    <li>PMB: +27 33 260 5111</li>
                </ul>
                    </div>
                
                    <div className="university">
                        <h3>University of Limpopo </h3>
                <ul>
                    <li>Website: <a href="https://www.ul.ac.za/" target="_blank">www.ul.ac.za</a></li>
                    <li>Switchboard: (015) 268 9111</li>
                    <li>Switchboard: (015) 268 3332</li>
                    <li>Switchboard: (015) 268 3276</li>
                </ul>
                    </div>
                        
                    <div className="university">
                        <h3>University of Mpumalanga </h3>
                <ul>
                    <li>Website: <a href="https://www.ump.ac.za/" target="_blank">www.ump.ac.za</a></li>
                    <li>Switchboard: (013) 002 0001</li>
                    <li>Email: info@ump.ac.za</li>
                </ul>
                    </div>

                    <div className="university">
                        <h3>University of Pretoria </h3>
                <ul>
                    <li>Website: <a href="https://www.up.ac.za/" target="_blank">www.up.ac.za</a></li>
                    <li>Switchboard: +27 (0)12 420 3111</li>
                    <li>Email: info@up.ac.za</li>
                </ul>

                    </div>

                    <div className="university">
                        <h3>University of South Africa </h3>
                <ul>
                    <li>Website: <a href="https://www.unisap.ac.za/" target="_blank">www.unisap.ac.za</a></li>
                    <li>Switchboard: 012 441 5888</li>
                    <li>Email: study-info@unisa.ac.za</li>
                </ul>
                    </div>

                    <div className="university">
                        <h3>University of the Free State </h3>
                <ul>
                    <li>Website: <a href="https://www.ufs.ac.za/" target="_blank">www.ufs.ac.za</a></li>
                    <li>Bloemfontein Campus: +27 51 401 9111</li>
                    <li>Qwaqwa Campus: +27 58 718 5000</li>
                    <li>South Campus: +27 51 401 9111</li>
                </ul>
                    </div>
                
                    <div className="university">
                        <h3>University of the Western Cape </h3>
                <ul>
                    <li>Website: <a href="https://www.uwc.ac.za/" target="_blank">www.uwc.ac.za</a></li>
                    <li>Call Centre : +27 21 959 2911</li>
                </ul>
                    </div>
                
                    <div className="university">
                        <h3>University of the Witwatersrand </h3>
                <ul>
                    <li>Website: <a href="https://www.wits.ac.za/" target="_blank">www.wits.ac.za</a></li>
                    <li>General enquiries : +27 (0)11 717 1000</li>
                    <li>Admission enquiries: +27 (0)11 717 1888</li>
                </ul>
                    </div>
                
                    <div className="university">
                        <h3>Vaal University of Technology </h3>
                <ul>
                    <li>Website: <a href="https://www.vut.ac.za/" target="_blank">www.vut.ac.za</a></li>
                    <li>Call Centre : +27 (0)861 861 888</li>
                    <li>Admission enquiries: +27 (0)16 950 9356</li>
                </ul>
                    </div>
            
                    <div className="university">
                        <h3>University of Zululand </h3>
                <ul>
                    <li>Website: <a href="https://www.unizulu.ac.za/" target="_blank">www.unizulu.ac.za</a></li>
                    <li>Switchboard : +27 (0)35 902 6000</li>
                </ul>
                    </div>
                
                    <div className="university">
                        <h3>Walter Sisulu University </h3>
                <ul>
                    <li>Website: <a href="https://www.wsu.ac.za/" target="_blank">www.wsu.ac.za</a></li>
                    <li>Mthatha Campus : 047 502 2844</li>
                </ul>
                    </div>               
                
                </div>
            </section>
            <Footer />
    </div>
  )
}

export default Tvet