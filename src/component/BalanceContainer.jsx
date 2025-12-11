import React from 'react'
export default function BalanceContainer(props) {
    const {ExpenseData}=props;
    let income=0;
    let expense=0;
    ExpenseData.forEach((data)=>{
        if(data.amount>=0){
            income=income+parseInt(data.amount);
        }else{
            expense=expense+parseInt(data.amount)
        }
    })
  return (
    <div><center>
      <h1>Balance</h1>
      </center>
      <div className='balance-container'>
        <div className='income-container'>
            <h1>Income</h1>
            <h3>₹{income}</h3>
        </div>
        <div className='expense-container'>
            <h1>Expense</h1>
            <h3>₹{expense}</h3>
        </div>
        <div className='bal-container'>
            <h1>Balance</h1>
            <h3>₹{income+expense}</h3>
        </div>
      </div>
    </div>
  )
}