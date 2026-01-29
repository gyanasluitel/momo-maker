import { createRoot } from "react-dom/client"
import Momo from "./Momo";

const App = () => {
    return (
        <div>
            <h1>Hello, I am momo maker</h1>

            <Momo name="Chicken" description="Tasty Juicy Momo" />
            <Momo name="Veg" description="Not so tasty momo" />
        </div>
    )
};

const container = document.getElementById("root") as HTMLElement;
const root = createRoot(container);

root.render(<App />);