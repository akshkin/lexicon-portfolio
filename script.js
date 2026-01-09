import { projectsData } from "./data.js";

const revealElements = document.querySelectorAll(".reveal");
const projectsContainer = document.querySelector(".projects-grid");

const observer = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add("show");
			}
		});
	},
	{
		threshold: 0.2,
	}
);

console.log(projectsData);
revealElements.forEach((el) => observer.observe(el));

projectsData.forEach((project) => {
	const projectCard = document.createElement("div");
	projectCard.classList.add("project-card");
	projectCard.innerHTML = `
		<img src="${project.image}" alt="${project.title}" class="project-image"/>
		<h3 class="project-title">${project.title}</h3>
		<p class="project-description">${project.description}</p>
		<div class="project-links">
			<a href="${project.demo}" target="_blank" class="project-link">Live Demo</a>
			<a href="${project.githubLink}" target="_blank" class="project-link">GitHub</a>
		</div>
	`;
	projectsContainer.appendChild(projectCard);
});
