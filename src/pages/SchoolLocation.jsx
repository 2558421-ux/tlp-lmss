import React, { useState, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
//import "./style.css";
import Footer from "../components/Footer";

const SchoolLocation = () => {
  const [searchLocation, setSearchLocation] = useState("");
  const [selectedSchool, setSelectedSchool] = useState({
    name: "John Orr Engineering",
    address: "Empire Street &, Owl St, Milpark, Johannesburg, 2006",
    coordinates: [-26.1893, 28.0247], // Default location
  });

  const [schools] = useState([
    { name: "John Orr Engineering", address: "Empire Street &, Owl St, Milpark, Johannesburg, 2006", coordinates: [-26.1893, 28.0247] },
    { name: "Mandisa Sheceka School of Mining", address: "11347 Utlhanong Dr, Kagiso, Krugersdorp, 1754", coordinates: [-26.1265, 27.7873] },
    { name: "Curtis Nkondo School", address: "2362 Biyela St, Emdeni South, Soweto, 1861", coordinates: [-26.2792, 27.8545] },
    { name: "Katlehong Technical School", address: "Section, 309 Khumalo St, Goba, Katlehong, 1434", coordinates: [-26.3481, 28.1523] },
    { name: "Dr Molefi Oliphant School", address: "4893, Thomas Nkobi Street, Bophelong Ext.9, Bophelong, Vanderbijlpark", coordinates: [-26.7691, 27.8376] },
    { name: "Khutlo Tharo School", address: "57300, Zone 3, Zone - 3, Sebokeng, Vanderbijlpark", coordinates: [-26.5865, 27.8539] },
    
    { name: "Central Johannesburg TVET College", address: "5 Ubla Ave, Parktown, Johannesburg", coordinates: [-26.1823, 28.0355] },
    { name: "Ekurhuleni East TVET College", address: "Sam Ngema Rd, Kwa-Thema, Springs", coordinates: [-26.2667, 28.4167] },
    { name: "Ekurhuleni West TVET College", address: "Cnr. Flag & Rose-Innes Rd, Germiston", coordinates: [-26.2285, 28.1706] },
    { name: "Sedibeng TVET College", address: "37 Voortrekker St, Vereeniging", coordinates: [-26.6731, 27.9315] },
    { name: "South West Gauteng TVET College", address: "Cnr. Main Rd & Molapo, Soweto", coordinates: [-26.2674, 27.8951] },
    { name: "Tshwane North TVET College", address: "Cnr. Pretorius & Du Toit St, Pretoria", coordinates: [-25.7449, 28.1878] },
    { name: "Tshwane South TVET College", address: "85 Francis Baard St, Pretoria", coordinates: [-25.7456, 28.1952] },
    { name: "Coastal TVET College", address: "Hammasdale, KwaZulu-Natal", coordinates: [-29.8181, 30.7541] },
    { name: "Elangeni TVET College", address: "Pinetown, KwaZulu-Natal", coordinates: [-29.8192, 30.8609] },
    { name: "Esayidi TVET College", address: "Port Shepstone, KwaZulu-Natal", coordinates: [-30.7414, 30.4549] },
    { name: "Majuba TVET College", address: "Newcastle, KwaZulu-Natal", coordinates: [-27.7459, 29.9328] },
    { name: "Mnambithi TVET College", address: "Ladysmith, KwaZulu-Natal", coordinates: [-28.5628, 29.7781] },
    { name: "Mthashana TVET College", address: "Vryheid, KwaZulu-Natal", coordinates: [-27.7644, 30.7914] },
    { name: "Thekwini TVET College", address: "Durban, KwaZulu-Natal", coordinates: [-29.8587, 31.0218] },
    { name: "Umfolozi TVET College", address: "Richards Bay, KwaZulu-Natal", coordinates: [-28.7787, 32.0383] },
    { name: "Umgungundlovu TVET College", address: "Pietermaritzburg, KwaZulu-Natal", coordinates: [-29.6006, 30.3794] },
  
  ]);

  const mapRef = useRef(null);
  const mapContainerRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current, {
        center: selectedSchool.coordinates,
        zoom: 12,
        zoomControl: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(mapRef.current);

      markerRef.current = L.marker(selectedSchool.coordinates)
        .addTo(mapRef.current)
        .bindPopup(`<b>${selectedSchool.name}</b><br>${selectedSchool.address}`)
        .openPopup();
    } else {
      mapRef.current.setView(selectedSchool.coordinates, 12);
      markerRef.current.setLatLng(selectedSchool.coordinates)
        .setPopupContent(`<b>${selectedSchool.name}</b><br>${selectedSchool.address}`)
        .openPopup();
    }

    setTimeout(() => {
      mapRef.current.invalidateSize();
    }, 500);
  }, [selectedSchool]);

  const handleSearchChange = (e) => {
    setSearchLocation(e.target.value);
  };

  const handleSearch = () => {
    const foundSchool = schools.find((school) =>
      school.name.toLowerCase().includes(searchLocation.toLowerCase())
    );

    if (foundSchool) {
      setSelectedSchool(foundSchool);
    } else {
      alert("School not found. Try another name.");
    }
  };

  return (
    <div>
      <header>
        <h1>School Location Finder</h1>
        <p>Search for technical schools in Gauteng, South Africa.</p>
      </header>

      {/* Search Section */}
      <section className="search-schools">
        <div className="search-bar">
          <input
            type="text"
            id="location-search"
            value={searchLocation}
            onChange={handleSearchChange}
            placeholder="Enter school name"
          />
          <button type="button" id="search-button" onClick={handleSearch}>
            Search
          </button>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-container">
        <div
          ref={mapContainerRef}
          id="map"
          style={{
            height: "400px",
            width: "100%",
            borderRadius: "10px",
            border: "2px solid #ddd",
          }}
        ></div>
      </section>

      {/* List of Schools */}
      <section className="school-list">
        <h2>Available Technical Schools</h2>
        <div className="school-grid" id="school-grid">
          {schools.map((school, index) => (
            <div
              key={index}
              className={`school-item ${selectedSchool.name === school.name ? "selected" : ""}`}
              onClick={() => setSelectedSchool(school)}
              style={{
                cursor: "pointer",
                padding: "10px",
                border: "1px solid #ccc",
                margin: "5px 0",
                borderRadius: "5px",
                backgroundColor: selectedSchool.name === school.name ? "#000" : "black",
              }}
            >
              <h3>{school.name}</h3>
              <p>Address: {school.address}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default SchoolLocation;
