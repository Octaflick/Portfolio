import { useState } from "react";
import github_Logo from "../assets/github.svg";
import webLogo from "../assets/web.svg";

export default function Archives() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div class='archives'>
			<fieldset>
				<legend>
					<button
						className='archives-toggle'
						type='button'
						aria-expanded={isOpen}
						aria-controls='archived-projects'
						onClick={() => setIsOpen((open) => !open)}>
						Archives (Click Me)
					</button>
				</legend>
				<div id='archived-projects' hidden={!isOpen}>
					<div className='project-sub' id='SpendWise'>
						<h4>SpendWise</h4>
						<p>
							A offline-first finance tracker made to practice ORMs and DBMS.
							Uses postgress
						</p>
						<div className='view-projects'>
							<a
								className='project-link-live'
								href='https://spendwise-frontend-iozh.onrender.com/'>
								View Live
								<img src={webLogo} /> 
							</a>
							<a
								className='project-link-github'
								href='https://github.com/shreysaxena956/SpendWise'>
								View on Github
								<img src={github_Logo} />
							</a>
						</div>
					</div>
					<div className='project-sub' id='reactified-portfolio'>
						<h4>Reactified Portfolio</h4>
						<p>
							Turned my pure HTML & CSS Portfolio to a React based webpage.
							Plans to make it immersive and interactive.
						</p>
						<div className='view-projects'>
							<a
								className='project-link-live'
								href='https://portfolio-vedanttapkir.vercel.app/'>
								View Live
								<img src={webLogo} /> 
							</a>
							<a
								className='project-link-github'
								href='https://github.com/Octaflick/Portfolio'>
								View on Github
								<img src={github_Logo} />
							</a>
						</div>
					</div>
					<div className='project-sub' id='self-help-diary'>
						<h4>Self Help Diary</h4>
						<p>First React project to learn the fundamentals of React</p>
						<div className='view-projects'>
							<a
								className='project-link-live'
								href='https://self-help-diary.vercel.app'>
								View Live
								<img src={webLogo} /> 
							</a>
							<a
								className='project-link-github'
								href='https://github.com/Octaflick/self-help-diary'>
								View on Github
								<img src={github_Logo} />
							</a>
						</div>
					</div>
					<div className='project-sub' id='bite-knights'>
						<h4>Bite Knights</h4>
						<p>
							A fully fledged commerce website to order items,suggest menu,etc
							in Pure HTML & CSS.
						</p>
						<div className='view-projects'>
							<a
								className='project-link-github'
								href='https://github.com/Octaflick/bite-knights'>
								View on Github
								<img src={github_Logo} />
							</a>
						</div>
					</div>
					<div className='project-sub' id='slms'>
					<h4>School Library Management System</h4>
					<p>
						Python based GUI Application. Stores data in excel sheets. Offers a
						simple way to store records of book issues,student history,book
						history,etc.
					</p>
					<div className='view-projects'>

                         <a
							className='project-link-github'
							href='https://github.com/Octaflick/SLMS'>
							View on Github
							<img src={github_Logo} />
						</a>
					</div>
				</div>
				</div>
			</fieldset>
		</div>
	);
}
