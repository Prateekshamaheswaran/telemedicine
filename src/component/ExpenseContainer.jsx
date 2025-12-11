import React from 'react'
import { useState } from 'react'
import History from './histroy';
import BalanceContainer from './BalanceContainer';
function ExpenseContainer() {
    const[items,setitems]=useState("");
    const[amount,setamount]=useState(0)
    const[expences,setexpences]=useState([])
    function handleitems(e){
        setitems(e.target.value)
    }
    function handleamount(e){
        setamount(e.target.value)
    }
    function handleSubmit(e){
        e.preventDefault();
        setexpences([...expences,{items,amount}])
        setitems("");
        setamount("");

        
    }
  return (
    <div className='container'>
      <div>
        <BalanceContainer ExpenseData={expences} />
      </div>
    <div>
      <center>
      <h1>Add expense</h1><br/>
      <form onSubmit={handleSubmit} className='form-section'>
        <input type='text' placeholder='add expences' value={items} onChange={handleitems}/>
        <br/><input type='number' placeholder='add amount' value={amount} onChange={handleamount}/>
        <br/><button type='submit'>Add amount</button>
        

      </form>
      </center>
    </div>
    <div>
      <br></br>
        <History ExpenseData={expences}/>
    </div>
    </div>
  )
}

export default ExpenseContainer