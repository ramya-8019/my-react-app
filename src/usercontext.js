import { useState,createContext, useContext } from "react";
    const UserContext = createContext();
function Component1()
{
const[user,setUser]= useState("Mahesh");
return(
    <UserContext.Provider value={user}>
    
    <h5>{`Hello ${user}!`}</h5>
    <Component2></Component2>
    </UserContext.Provider>
);
}
function Component2()
{
return(
    <>
    <h5>Sowmya Component</h5>
    <Component3></Component3>
    </>
)
}
function Component3()
{
return(
    <>
    <h5>Neeraja Component</h5>
    <Component4></Component4>
    </>
)
    
}
function Component4()
{
   const a = useContext(UserContext);
return(
<>
<h5>Srikar Component</h5>
      <h2>{`Hello ${a} again!`}</h2>

</>
);
}
export default Component1;