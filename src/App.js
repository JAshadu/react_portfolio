import './App.css';
import { useState } from 'react';
import TechSkill from './components/TechSkill/TechSkill';
import Card from './components/Card/Card';
import Project from './components/Project/Project';
import { ContactUs } from './resources/ContactUs';
import techSkills from './resources/techSkills';
import projectInfo from './resources/projectInfo';
import cardInfo from './resources/cardInfo';
import cvImg from './resources/cv_screenshot.png';
import cvLink from './resources/Joseph Ashadu (CV).pdf';
import emailBanner from './resources/white email banner.svg';
import linkedinImg from './resources/linkedin logo copy.png';
import githubImg from './resources/github trnsp copy.png';
import instaImg from './resources/insta logo copy.png';

function App() {
  const [header, setHeader] = useState(false)

  const changeHeaderBackground = () => {
    if(window.scrollY >= 420){
        setHeader(true);
    }
    else{
        setHeader(false);
    }
  }

  window.addEventListener('scroll', changeHeaderBackground)

  const [burger, setBurger] = useState(false)
  const [menuDiv, setMenuDiv] = useState(false)
  const [clickedMenu, setClickedMenu] = useState(false)

  const showMenu = () => {
    if(!clickedMenu) {
      setBurger(true)
      setMenuDiv(true)
    }
    else {
      setBurger(false)
      setMenuDiv(false)
    }
    setClickedMenu(!clickedMenu)
  }

  const hideMenu = () => {
    setBurger(false)
    setMenuDiv(false)
  }

  return (
    <div className="App">
      <header className={header ? 'header active' : 'header'}>
        <a id='home' href='/#'>JAshadu</a>
        <div className={burger ? 'burger active' : 'burger'} onClick={showMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className={menuDiv ? 'menuDiv active' : 'menuDiv'}>
          <nav className='menu'>
            <a href='/#about' onClick={hideMenu}>About</a>
            <a href='/#projects' onClick={hideMenu}>Projects</a>
            <a href='/#cv' onClick={hideMenu}>CV</a>
            <a href='/#contact' onClick={hideMenu}>Contact</a>
          </nav>
        </div>
      </header>
      <main>
        <div className='main-section' id='intro'>
          <div className='name'>
            <h1>Joseph Ashadu</h1>
            <div>
              <h3>Full Stack Developer</h3>
              <h4>London, United Kingdom</h4>
            </div>
          </div>
          <div className='tech-skills'>
            {techSkills.map(skill => <TechSkill
            key={skill.id}
            {...skill} />)}
          </div>
        </div>
        <div className='main-section' id='about'>
          <div className='about-text'>
            <div className='journey'>
              <h2>About Me...</h2>
              <p>I am a self-taught software developer currently going through a career change. I've been a delivery driver for 3+ years, and although I love to drive I always knew this wasn't what I wanted to do career wise. That's when my friend introduced me to coding. I've always been fascinated by technology, so when told that I could learn how to build an app from scratch, my interest was piqued.</p>
              <p>I have frontend knowledge of HTML, CSS, JavaScript and React, as well as backend knowledge of Node.js, Express.js, API requests, and PostgreSQL. I've learnt how to connect the two ends using node-postgres, and I am currently learning how to deploy full-stack web apps, whilst gaining an understanding of the security risks that come with it.</p>
            </div>
            <div className='about-course'>
              <div className='codecademy'>
                <h3>Current Course: <a href='https://www.codecademy.com/learn/paths/full-stack-engineer-career-path' target='_blank' rel='noopener noreferrer'>Full-Stack Engineer Codecademy</a></h3>
                <div className='progress'>
                  <h4>Progress: <span>75% Complete</span></h4>
                  <div className='progress-bar'>
                    <div id='current-progress' style={{width: '75%'}}></div>
                  </div>
                  <em>*Last updated: 14th December 2026</em>
                </div>
              </div>
            </div>
          </div>
          <div id='fact-cards'>
            {cardInfo.map(card => <Card 
            key={card.id}
            {...card} />)}
          </div>
        </div>
        <div className='main-section' id='projects'>
          <h2>My Projects...</h2>
          <div className='my-work'>
            {projectInfo.map(project => <Project 
            key={project.id}
            {...project} />)}
          </div>
        </div>
        <div className='main-section' id='cv'>
          <div className='cv-text'>
            <h2>My CV</h2>
            <a href={cvLink} target='_blank' rel='noopener noreferrer'>View CV</a>
          </div>
          <div className='cv-preview'>
            <img src={cvImg} alt='Preview of CV'></img>
          </div>
        </div>
        <div className='main-section' id='contact'>
          <div className='contact-text'>
            <h2>Say hello...</h2>
            <p>Want to get in touch? Send me an email or follow any of my socials below!</p>
          </div>
          <div className='form'>
            <ContactUs/>
          </div>
        </div>
      </main>
      <footer>
        <div className='my-email'>
          <img src={emailBanner} alt='Email Icon'></img>
          <h4>jashadu123@gmail.com</h4>
        </div>
        <div>
          <a href='/#' id='back-to-top'>Back To Top</a>
        </div>
        <div className='my-socials'>
          <a href='https://www.linkedin.com/in/joseph-a-9360763a1' target='_blank' rel='noopener noreferrer'><img src={linkedinImg} alt='Link to LinkedIn Profile'></img></a>
          <a href='https://github.com/JAshadu' target='_blank' rel='noopener noreferrer'><img src={githubImg} id='github-logo' alt='Link to GitHub Profile'></img></a>
          <a href='https://www.instagram.com/jb.ash_' target='_blank' rel='noopener noreferrer'><img src={instaImg} alt='Link to Instagram Profile'></img></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
