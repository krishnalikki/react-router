import React, { Component } from 'react'

export class Add extends Component {
  constructor(props) {
    super(props)
  
    this.state = {
       name:'',price:0
    }
  }

changeHandler=(event)=>{
  this.setState({[event.target.name]:event.target.value})
}
submitHandler=(event)=>{
  event.preventDefault()
  console.log(this.state)
  fetch('http://localhost:3000/products',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(this.state)
  })
  .then(res=>{
    console.log(res)
    if(res.status===201){
      alert('product added successfully')
      window.location.href='/'
    }
  })
}

render() {
    const {name,price}=this.state
    return (
      <div className='container w-50'>
        <h1 className='text-primary mb-3'> Add Product</h1>
        <form method="POST" onSubmit={this.submitHandler}>
          <div>
            <label for="name" className='form-label mb-3 '>Name</label>
            <input type="text" name="name" id="name" className='form-control mb-3'
            defaultValue={name} onChange={this.changeHandler}/>
          </div>
          <div>
            <label for="price" className='form-label mb-3'>Price</label>
            <input type="text" name="price" id="price" className='form-control mb-3'
            defaultValue={price} onChange={this.changeHandler}/>
          </div>
          <div>
            <button type="submit" value="Add" className='btn btn-success'>add</button>
          </div>
        </form>
      </div>
    )
  }
}

export default Add