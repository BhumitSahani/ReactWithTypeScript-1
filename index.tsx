import {createRoot, Root} from "react-dom/client"
import App from "./App"
import {JSX} from 'react'


const root:Root = createRoot(document.querySelector("#root") as HTMLElement)

root.render(
    <App />
)