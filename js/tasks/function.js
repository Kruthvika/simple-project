
// callback
function rain(accept)
{
    console.log("HI How are you")
    accept("how is the day")
}
function summer(msg)
{
    console.log("I like ice cream") 
}
rain(summer)


  function maketea(x,y,callback)
  {
    console.log("on  the gas");
    callback()
    console.log('have ${x} with ${y}');
  }

  function boilWater() 
  {
  console.log("water is boied you can proceed");   
  }
  maketea("make tea","good day biscute",boilwater)

//   nested function

function honeymoon()
{
    let afteroneyear="baby boy"
    console.log(afteroneyear);

    console.log("enjoy the honeymoon")
    
    
}
  honeymoon()