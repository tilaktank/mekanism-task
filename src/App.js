import { useState } from 'react';
import './App.css';

function App() {

  const [numberArray, setNumberArray] = useState([
    { Id: 1, Value: 1, IsActive: false },
    { Id: 2, Value: 2, IsActive: false },
    { Id: 3, Value: 3, IsActive: false },
    { Id: 4, Value: 4, IsActive: false },
    { Id: 5, Value: 5, IsActive: false },
    { Id: 6, Value: 6, IsActive: false },
    { Id: 7, Value: 7, IsActive: false },
    { Id: 8, Value: 8, IsActive: false },
    { Id: 9, Value: 9, IsActive: false },
  ])

  const [gridBoxArray, setGridBoxArray] = useState([
    { Id: 1, Value: null },
    { Id: 2, Value: null },
    { Id: 3, Value: null },
    { Id: 4, Value: null },
    { Id: 5, Value: null },
    { Id: 6, Value: null },
    { Id: 7, Value: null },
    { Id: 8, Value: null },
    { Id: 9, Value: null },
  ])

  const handleOnClick = (id) => {
    const availableNumbers = (numberArray ?? [])?.filter((number) => !number?.IsActive)

    setGridBoxArray(gridBoxArray?.map((layout, layoutIndex) => ({
      Id: layout?.Id,
      Value: layout?.Id === id ? availableNumbers[0]?.Value : layout?.Value,
    })))

    setNumberArray(numberArray?.map((number, numberIndex) => ({
      Id: number?.Id,
      Value: number?.Value,
      IsActive: number?.Id === availableNumbers[0]?.Id ? true : number?.IsActive
    })))
  }

  const handleClear = () => {
    setGridBoxArray(gridBoxArray?.map((layout) => ({
      Id: layout?.Id,
      Value: null
    })))
    setNumberArray(numberArray?.map((number) => ({
      Id: number?.Id,
      Value: number?.Value,
      IsActive: false
    })))
  }

  return (
    <div className="App">
      <div className='section'>
        <div className='grid-layout'>
          {(gridBoxArray ?? []).map((gridLayout, gridLayoutIndex) => (
            <div key={gridLayoutIndex} className={`num-div ${gridLayout?.Value !== null ? "active" : ""}`} onClick={() => gridLayout?.Value === null && handleOnClick(gridLayout?.Id)}>
              {gridLayout?.Value ?? ""}
            </div>
          ))}
        </div>
        <div>
          <button className='clear-button' onClick={() => handleClear()}>Clear</button>
        </div>
      </div>
    </div >
  );
}

export default App;
