  import React, { useEffect , useState } from 'react'

  const Process = () => {

    // const fetchdatas = fetch("https://dummyjson.com/recipes")
    // console.log(fetchdatas)

    const [newdata,setNewdata] = useState([])

    const fetchdatas = async ()=>{

      const fetchdate = await fetch("https://dummyjson.com/recipes?limit=5")
      const datas = await fetchdate.json()
      const data = await datas.recipes

      setNewdata(data)
    }

    useEffect(()=>{
      
      fetchdatas()
      

    },[])

    return (

      <>
      {
        newdata.map((e)=>(
            <div key={e.id}>
              <ul>
                <li>{e.id}--{e.name}</li>
                <li>{e.ingredients}</li>
              </ul>
              
            </div>
        ))
      }
      </>
    )
  }

  export default Process