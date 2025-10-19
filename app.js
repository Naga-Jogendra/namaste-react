/*
* 
*     <div id="parent">
*         <div id="child">
*             <h1>Hello World from h1 React!</h1>
*             <h2>Hello World from h2 React!</h2>
*         </div>
*         <div id="child2">
*             <h1>Hello World from h1 React!</h1>
*             <h2>Hello World from h2 React!</h2>
*         </div>
*     </div>
*
*/









// Create a React element
const parent = React.createElement(
    "div",
     { id: "parent" },
     [React.createElement('div',{ id: "child" },
     [ React.createElement('h1',{}, "Hello World from h1 React!"),
       React.createElement('h2',{}, "Hello World from h2 React!")
     ]), 
    React.createElement('div',{ id: "child2" },
     [ React.createElement('h1',{}, "Hello World from h1 React!"),
       React.createElement('h2',{}, "Hello World from h2 React!")
     ])]);

console.log(parent);

// Linking Root with Html Element
const root = ReactDOM.createRoot(document.getElementById('root'));

// Rendering into the DOM
root.render(parent);