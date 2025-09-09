import axios from "axios";
import { useEffect, useState } from "react";
function Axiotable()
{
    const[data,setData]=useState([]);
    useEffect(()=>{
axios.get("https://jsonplaceholder.typicode.com/users").then(
    response=>setData(response.data)    
        ) 
       },[])
    return(
        <>
                         <table border="2">
                            <tr>
                <th>id</th><th>name</th><th>email</th><th>address</th>
            </tr>
             {
               data.map(item =>
                <tr>
                    <td>{item.id}</td><td>{item.name}</td><td>{item.email}</td>
                    <td>{item.address.city} </td>
                </tr>
                )
}
</table>

        </>
    )
}
export default Axiotable;