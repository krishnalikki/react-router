import React, { Component } from 'react'

import Add from './Add'
import Edit from './Edit'

export class Dashboard extends Component {
  constructor(props) {
    super(props)
  
    this.state = {
       products:[]
    }
  }
  componentDidMount(){
    fetch('http://localhost:3000/products')
    .then(response=> response.json())
    .then(data=>{
        //console.log(data);
        this.setState({products:data})
    })
  }
  render() {
    // destructuring
    const {products}=this.state
    
    return (
      <div className='container'>
        <h1 className='text-primary bg-light w-75'>Product List</h1>
        <table className='table table-responsive table-hover table-bordered w-75 text-center'>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                   products.map(
                    (product,index)=>(
                        <tr key={index}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.price}</td>
                            <td>
                               <a href={`edit/${product.id}`} className='btn btn-success m-2'>edit</a>
                               <a href={`delete/${product.id}`} className='btn btn-success m-2'>delete</a>
                            </td>
                        </tr>
                    )
                    )
                }
            </tbody>
        </table>

        <a href="add" className='btn btn-success'>Add Product</a>
      </div>
    )
  }
}

export default Dashboard