import React from 'react'
import NavBar from './components/NavBar.jsx'
import ProfileCard from './components/ProfileCard.jsx'
import './App.css'


export default function App() {

const actor = {
photo: '/jhonny.jpg', 
name: 'Johnny',
lastName: 'Depp',
age: 61,
nationality: 'USA',
movies: ['Pirates of the Caribbean', 'Edward Scissorhands', 'Transcendence'],
education: ['University of Arts', 'University of UCLA'],
bio: 'Actor y productor. Conocido por crear personajes icónicos en cine comercial y de autor. Este texto es de ejemplo para completar el bloque de biografía con varias líneas y simular el largo del enunciado.'
}


return (
<div className="page">
<NavBar tabs={["Home", "About", "Career", "Education"]} />
<main className="container">
<ProfileCard actor={actor} />
</main>
</div>
)
}