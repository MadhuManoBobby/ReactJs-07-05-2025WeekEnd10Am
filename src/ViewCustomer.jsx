import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeCustomer } from './slice/CustomerSlice'


export const ViewCustomer = (props) => {
    // const {customer} = props
    const customers = useSelector(state => state.customers)
    const dispatch = useDispatch();

    const deleteCustomer = (index) =>{
        dispatch(removeCustomer(index))
    }

  return (
    <div className='view'>
        <h2>View Customer</h2>
        <ul style={{listStyle:'none'}}>
            {customers.map((customer,index)=> <li>{customer} <button onClick={() => deleteCustomer(index)}>Delete</button></li>)}
        </ul>
    </div>
  )
}
