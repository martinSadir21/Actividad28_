import React from 'react'


function SectionTitle({ children }) {
return <h4 className="section__title">{children}</h4>
}


export default function ProfileCard({ actor }) {
return (
<section className="card">
<div className="card__left">
<img src={actor.photo} alt={`${actor.name} ${actor.lastName}`} className="avatar" />
</div>


<div className="card__right">
<h3 className="muted">Personal information:</h3>
<ul className="kv">
<li><span>Name:</span> {actor.name}</li>
<li><span>Last Name:</span> {actor.lastName}</li>
<li><span>Age:</span> {actor.age}</li>
<li><span>Nationality:</span> {actor.nationality}</li>
</ul>


<SectionTitle>Experience in movies:</SectionTitle>
<ul className="bullets">
{actor.movies.map((m, i) => <li key={i}>{m}</li>)}
</ul>


<SectionTitle>Education:</SectionTitle>
<ul className="bullets">
{actor.education.map((e, i) => <li key={i}>{e}</li>)}
</ul>


<SectionTitle>Bio:</SectionTitle>
<p className="bio">{actor.bio}</p>
</div>
</section>
)
}