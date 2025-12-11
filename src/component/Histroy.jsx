import React from 'react'

function History(props) {
    const {ExpenseData}=props;
    return (
    <div>
     {ExpenseData.map((item, index)=>{
        return(
            <div className={item.amount>=0 ?"income":"expense"} >
              <>
                <h3>{item.items}</h3>
                <h3>{item.amount}</h3>
                </>
            </div>
        )
     })}
    </div>
  )
}
export default History