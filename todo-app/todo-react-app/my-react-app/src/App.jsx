import'.//App.css';
import Counter from './Components/Counter';

function App(){

  const heading ="To Do App";
  const todos=[
    {
      id:1,
      text: "Go to market",
      isComplete: FontFaceSetLoadEvent

    },


    {
      id:2,
      text:"Meet a friend",
      isComplete: false
    },
  ]
  return(
    <div>
      <Counter>
        <hr />
      </Counter>
      <h3>{heading}-{9+19}</h3>
      <form action="">
        <input type="text" placeholder="Enter todo"/>
        <button type="submmit" > submmit</button> 
      </form>
      <ul>
         {
          todos.map((item)=> (
            <li key={item.id}>{item.text}</li>
          ))
         }
      </ul>
     </div>
  )
}
export default App; 