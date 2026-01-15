import React, { useState, useEffect } from "react";
//import "./style.css";
import { db, ref, onValue } from "../firebaseConfig"; // Import Firebase functions
import "./Communication.css";
import "./events.css";
import events_icon from "../assets/img/events_icon.png";
import Footer from "../components/Footer";

const Events = () => {
    const [events, setEvents] = useState([]); // Store fetched events
    const [expandedEvent, setExpandedEvent] = useState(null); // Tracks which event is expanded

    // Fetch events from Firebase
    useEffect(() => {
        const eventsRef = ref(db, "Announcement");
        onValue(eventsRef, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();
                const eventList = Object.keys(data).map((key) => ({
                    id: key,
                    ...data[key],
                }));
                setEvents(eventList);
            } else {
                setEvents([]);
            }
        });
        }, []);

    return (
        <div>
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1>Upcoming Events</h1>
                        <p>Find out about the latest events happening near you!</p>
                    </div>
                    <div className="hero-images">
                        <img src={events_icon} alt="Contact Us Image" />
                    </div>
                </div>
            </section>

            {/* Search and Filter Events */}
            <section className="event-search">
                <h2>Search Events</h2>
                <form id="search-form">
                    <input type="text" id="search-bar" placeholder="Search by event name or location..." />
                    <select id="event-category">
                        <option value="">Category</option>
                        <option value="music">Music</option>
                        <option value="sports">Sports</option>
                        <option value="tech">Tech</option>
                        <option value="education">Education</option>
                    </select>
                    <button type="submit">Search</button>
                </form>
            </section>

            {/* Event Categories */}
            <section className="event-categories">
                <h2>Explore Event Categories</h2>
                <div className="categories-container">
                    <div className="category-item">
                        <h3>Music Events</h3>
                        <img src="icons/music-icon.png" alt="Music Icon" />
                        <p>Discover concerts and music festivals happening near you.</p>
                        <a href="music-events.html" className="button">Explore</a>
                    </div>
                    <div className="category-item">
                        <h3>Sports Events</h3>
                        <img src="icons/sports-icon.png" alt="Sports Icon" />
                        <p>Get involved with sports matches and tournaments.</p>
                        <a href="sports-events.html" className="button">Explore</a>
                    </div>
                    <div className="category-item">
                        <h3>Tech Conferences</h3>
                        <img src="icons/tech-icon.png" alt="Tech Icon" />
                        <p>Attend technology expos and innovation summits.</p>
                        <a href="tech-events.html" className="button">Explore</a>
                    </div>
                    <div className="category-item">
                        <h3>Education & Workshops</h3>
                        <img src="icons/education-icon.png" alt="Education Icon" />
                        <p>Join workshops and educational seminars.</p>
                        <a href="education-events.html" className="button">Explore</a>
                    </div>
                </div>
            </section>

            {/* Upcoming Events List */}
            <section className="upcoming-events">
                <h2>Upcoming Events</h2>
                <div className="event-list">
                    {events.length > 0 ? (
                        events.map((eventItem) => (
                            <div className="event-card" key={eventItem.announcementId}>
                                <img src={eventItem.imageUrl || "default-image.jpg"} alt={eventItem.title}
                                 onError={(e) => e.target.src = "default-image.jpg"} />
                                <div className="event-details">
                                    <h3>{eventItem.title}</h3>
                                    <p><strong>Date:</strong> 
                                    {eventItem.timestamp 
                                        ? new Date(Number(eventItem.timestamp)).toLocaleDateString("en-US", {
                                            year: "numeric",
                                            month: "long",
                                            day: "numeric"
                                        }) 
                                        : "No Date Available"}
                                    </p>
                                    <p>Location: {eventItem.location}</p>
                                    <button onClick={() => setExpandedEvent(expandedEvent === eventItem.id ? null : eventItem.id)}>
                                        {expandedEvent === eventItem.id ? "Hide Details" : "View Details"}
                                    </button>

                                    {/* Expand message below button when clicked */}
                                    {expandedEvent === eventItem.announcementId && (
                                        <div className="event-message">
                                            <p>{eventItem.message}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No upcoming events found.</p>
                    )}
                </div>
            </section>
          
            {/* Event Calendar */}
            <section className="event-calendar">
                <h2>Event Calendar</h2>
                <div className="calendar-container">
                    {/* You can use a JS library like FullCalendar or embed Google Calendar */}
                    <iframe
                        src="https://calendar.google.com/calendar/embed?src=your-calendar-id&ctz=Your-Timezone"
                        style={{ border: 0 }}
                        width="800"
                        height="600"
                    ></iframe>
                </div>
            </section>

            {/* Newsletter Subscription */}
            <section className="newsletter">
                <h2>Stay Updated</h2>
                <form id="newsletter-form">
                    <input type="email" placeholder="Enter your email to get event updates" />
                    <button type="submit">Subscribe</button>
                </form>
            </section>
            <Footer />
        </div>
    );
};

export default Events;
