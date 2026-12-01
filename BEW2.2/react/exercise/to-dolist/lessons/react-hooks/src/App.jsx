import{useState, useEffect, useMemo} from "react";


const App = () => {
  const [count, setCount] = useState(0);
  const [secondCount, setSecondCount] = useState(0);

  //useEffect Dependency array behaviours
  //no dependency array - effect will run on every re-render, that means no matter what use state variable is being updated, it will run.
  //empty dependency array - effect will run only on the first load of the component.
  //dependency array with use State variable - effect will run when useState variable value changes, or respective setter function is called 

  useEffect(() => {
    /*setCount(count + 1) //DO NOT DO THIS (IT WILL INFINITE LOOP)*/
    document.title = `You clicked ${count} times, another count${secondCount} times`
  },[count, secondCount])

  //use effect is like a side effect, when something happens to your count it will change it.
  //if you dont want it to constantly happen, you need to use dpeendency array.
  //use effect response to the count changes it will not respond when your second count changes
  //it only detects changes on the dependency array

  /*return(
    <div className="d-flex justify-content-center">
      <p>You clicked {count} times</p>
      <button className="btn btn-primary ml-3" onClick={() => setCount(count + 1)}>
        Click Me
      </button>

      <p>You clicked {count} times</p>
      <button className="btn btn-primary ml-3" onClick={() => setSecondCount(count + 1)}>
        Click Me
      </button>
    </div>)*/
}

function Example({ list }) {
  const sortedList = useMemo(() => {
    return list.sort((a, b) => a - b);
  }, [list]);

  // render something with sortedList
}

export default App;