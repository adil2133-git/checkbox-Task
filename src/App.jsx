import React, {useState} from "react";

export default function App() {
  const list=[
    {id:1,option:"Gate"},
    {id:2,option:"DSA"},
    {id:3,option:"JAVA"},
    {id:4,option:"C++"},
    {id:5,option:"Web Development"}
  ]

  const [selectOption, setSelectOption] = useState(false)
  const [filtered, setFiltered] = useState([])

  const handleSelect = (id, checked) => {
    setFiltered((prev) => {
      if(checked){
        if(prev.some((item) => item.id === id)) return prev 
        const toSelect = list.find((item) => item.id === id)
        return toSelect ? [...prev, toSelect] : prev
      }else{
        return (prev.filter((item) => item.id !== id))
      }
    })
  }
  return (
    <div>
      <button onClick={() => setSelectOption((prev) => !prev)}>Select Option</button>
    
      
        {selectOption &&
        list.map((item) => (
          <li key={item.id}>
            <input 
            type="checkbox"
            checked={filtered.some((i) => i.id === item.id)}
            onChange={(e) => handleSelect(item.id,e.target.checked)}
            />{item.option}</li>
        ))}

      <h2>Selected items</h2>
          {filtered.map((t) => (
            <li key={t.id}>{t.option}</li>
          ))}
    </div>
  );
}
