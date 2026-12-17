# open frontend /n

# run 
- npm create vite@latest
- y
- project name (.)
- react
- javascript
- Eslinter as linter
- yes 
# change in main.jsx
- delete two from that exclude <app>
# change in app.jsx
- create a funtion APP and return <h4> hellow </h4>
### react component
1. js funtion that must return html contents
2. file must 
### Rule 
- App.jsx
- any component 
- must start with capital letter 
- extension 
## usestate 
- the funtion can be use to update the vairiable vailue . 
- it is a funtion that is avilable in react and it takes default vailue of vairiable 
## usestate
- it is a funtion of react paicage that will mainage page state , state means update on page(html) of any thing lick button click, vailidation error , a viriable vaiue change ect .
- it return two things
1. a vairiable 
2. a funtion 

`const [isLogin ,setLogin]=usestate(false);`
`const [count, setCount]=useState(0)`
`const [products,setProducts]=useState([])`
`const [error,setError]=useState(),`
`const[loading,setLoading]=useState(false);`
## useEfect
- it a funtion in react paickage that will automaticaly execute some code after page load 
it also conatins dependece array that will tell how many time useeffect will execute if it is blank then it execute only once