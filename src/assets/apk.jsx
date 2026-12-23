 const App = () => {
    let n = 12;
 let s = "sher"
 let b = true; // cannot be viewed in "VIEW" because they are KEYWORDS
 let un = undefined; // cannot be viewed in "VIEW" KEYWORDS
 let nu = null; // cannot be viewed in "VIEW" KEYWORDS
 let obj = object; // cannot be viewed in "VIEW" KEYWORDS
 let arr = [12,"hello", true] ; // same rule applies here too
 
   return (
     <div>
        <h1>Number: {n}</h1>
        <h2>String:{s}</h2>
        <h2>boolean:{b}</h2>
        <h2>undefined:{un}</h2>
        { <h2>Array:{arr} </h2>  /* values get concatenated  */}
        {/* <h2>Object: {obj}</h2>  this cannot be shown */}
        { <h2>Object: {obj.name}</h2> /* this can be shown */}
     </div>
   )
 }
 
 export default App