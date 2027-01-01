import {JSX} from 'react'
import reactLogo from '../src/assets/react.svg';

export default function Navbar():JSX.Element{
    return (
        <header>
            <nav>
                <img src="../src/assets/react.svg" alt="react-logo"/>
                <span>ReactFacts</span>
            </nav>
        </header>
    )
}
