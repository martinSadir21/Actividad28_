import React from 'react'


export default function NavBar({ tabs = [] }) {
return (
<nav className="nav">
{tabs.map((t, i) => (
<button key={i} className="nav__tab" type="button">{t}</button>
))}
</nav>
)
}