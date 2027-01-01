import Main from "./component/Main"
import Navbar from "./component/Navbar"
import {JSX} from 'react'

export default function App():JSX.Element{
    return(
        <>
            <Navbar />
            <Main />
        </>
    )
}