import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import AboutUs from './components/AboutUs'
import Footer from './components/Footer'

function App() {
	return (
		<React.Fragment>
			<div>
				<Navbar />
				<div className='bg-whiteSecondary'>
					<Hero />
					<Services />
					<AboutUs />
				</div>
				<div>
					<Footer />
				</div>
			</div>
		</React.Fragment>
	)
}

export default App
