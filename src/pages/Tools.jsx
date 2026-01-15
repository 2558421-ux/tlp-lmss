import React from 'react';
//import "./style.css";
import "./Tools.css";
import Footer from '../components/Footer';

const Tools = () => {
  return (
    <div className='tooling'>
          <section className="tools-section">
              <h2>Educational Tools</h2>
              <p>Explore the following tools designed to enhance the learning experience:</p>
              <div className='row'>
              <div className="tool-item">
                  <h3>Khan Academy</h3>
                  <p>A free online resource offering instructional videos, practice exercises, and a personalized learning dashboard.</p>
                  <a href="https://www.khanacademy.org" target="_blank">Visit Khan Academy</a>
              </div>
              <div className="tool-item">
                  <h3>Quizlet</h3>
                  <p>A study tool that provides learning tools such as flashcards, study games, and quizzes to help students learn.</p>
                  <a href="https://quizlet.com" target="_blank">Visit Quizlet</a>
              </div>
              <div className="tool-item">
                  <h3>Google Classroom</h3>
                  <p>An online platform that allows teachers to create, distribute, and grade assignments in a paperless way.</p>
                  <a href="https://classroom.google.com" target="_blank">Visit Google Classroom</a>
              </div>
              </div>
          </section>

          <section className="tools-section">
              <h2>Productivity Tools</h2>
              <p>These tools help improve productivity and organization:</p>
              <div className='row'>
              <div className="tool-item">
                  <h3>Trello</h3>
                  <p>A collaboration tool that organizes projects into boards, helping teams work together efficiently.</p>
                  <a href="https://trello.com" target="_blank">Visit Trello</a>
              </div>
              <div className="tool-item">
                  <h3>Evernote</h3>
                  <p>A note-taking app that helps users capture ideas and organize them into notebooks.</p>
                  <a href="https://evernote.com" target="_blank">Visit Evernote</a>
              </div>
              <div className="tool-item">
                  <h3>Microsoft OneNote</h3>
                  <p>A digital notebook for capturing and organizing information across devices.</p>
                  <a href="https://www.onenote.com" target="_blank">Visit OneNote</a>
              </div>
              </div>
          </section>

          <section className="tools-section">
              <h2>Additional Resources</h2>
              <p>Check out these additional resources to support your educational journey:</p>
              <div className='row'>
              <div className="tool-item">
                  <h3>Coursera</h3>
                  <p>Online courses from top universities and companies, covering a wide range of topics.</p>
                  <a href="https://www.coursera.org" target="_blank">Visit Coursera</a>
              </div>
              <div className="tool-item">
                  <h3>TED-Ed</h3>
                  <p>A platform for sharing educational videos and lessons, promoting curiosity and engagement.</p>
                  <a href="https://ed.ted.com" target="_blank">Visit TED-Ed</a>
              </div>
              </div>
          </section>
      <Footer />
    </div>
  )
}

export default Tools