import React from 'react'

export default function Main({data}) {
  return (

    <div className='box'>
    <table>
        <tr>
            <td>Customer Name</td>
            <td>Company</td>
            <td>Phone Number</td>
            <td>Email</td>
            <td>Country</td>
            <td>Status</td>
         </tr>
       
        {data.map((item)=>{
            return(
                 <tr>
                    <th>{item.customer_name}</th>
                    <th>{item.Company}</th>
                    <th>{item.phoneNumber}</th>
                    <th>{item.Email}</th>
                    <th>{item.Country}</th>
                    <th><button style={{background: item.Status == 'Active' ? 'green':'red' }}>{item.Status}</button></th>
                </tr>
            )
    
               
            })}
     </table>
     </div>
  )
}
