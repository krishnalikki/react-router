import React, { Component } from 'react'

export class Delete extends Component {

componentDidMount(){
  const id=window.location.pathname.split('/')[2];
  fetch(`http://localhost:3000/products/${id}`,{
    method:'DELETE'
  })
  .then(response=>{
    if(response.status===200){
      alert('product deleted successfully');
      window.location.href='/'
    }
  })
}

  render() {
    return (
      <div>Delete</div>
    )
  }
}

export default Delete