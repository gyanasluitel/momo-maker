// const Momo = () => {
//     return React.createElement("div", {className: "momo-bg"}, 
//         [
//             React.createElement("h1", {}, "Delicious Chicken Momo!"),
//             React.createElement("h1", {}, "Not Delicious Veg Momo!")
//         ]
//     )    
// }

const Momo = (props) => {
    return React.createElement(
        "div",
        {className: "momo-bg"},
        [
            React.createElement("h1", {}, "Delicious " + props.type + " Momo!"),
            React.createElement("p", {}, props.description)
        ]
    )
}

const App = () => {
    return React.createElement("div", {},  
        [
            React.createElement(Momo, {type: "Chicken", description: "Spicy and Tasty"}, null),
            React.createElement(Momo, {type: "Veg", description: "Healthy and Nutritious"}, null)
        ]
    )    
}

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));