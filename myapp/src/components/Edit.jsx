// import React, { Component } from 'react'

// export class Edit extends Component {
//   constructor(props) {
//     super(props)
  
//     this.state = {
//        id:'',name:'',price:''
//     }
//   }

// changeHandler=(event)=>{
//   this.setState({[event.target.name]:event.target.value})
// }
// submitHandler=(event)=>{
//   event.preventDefault()
//   console.log(this.state)
//   fetch(`http://localhost:3000/products/${this.state.id}`,{
//     method:'PUT',
//     headers:{'Content-Type':'application/json'},
//     body:JSON.stringify(this.state)
//   })
//   .then(res=>{
//     console.log(res)
//     if(res.status===200){
//       alert('product updated successfully')
//       window.location.href='/'
//     }
//   })
// }

//   render() {
//     const {name,price}=this.state
//     return (
//       <div className='container w-50'>
//         <h1 className='text-primary mb-3'> Update Product</h1>
//         <form method="PUT" onSubmit={this.submitHandler}>
//           <div className='row mb-3'>
//             <label for="name" className='form-label mb-3 '>Name</label>
//             <input type="text" name="name" id="name" className='form-control mb-3'
//             defaultValue={name} onChange={this.changeHandler}/>
//           </div>
//           <div>
//             <label for="price" className='form-label mb-3'>Price</label>
//             <input type="text" name="price" id="price" className='form-control mb-3'
//             defaultValue={price} onChange={this.changeHandler}/>
//           </div>
//           <div>
//             <button type="submit" value="update" className='btn btn-success'>update</button>
//             <button type="reset" value="reset" className='btn btn-success'>Reset</button>
//           </div>
//         </form>
//       </div>
      
//     )
//   }
// }

// export default Edit
import React, { Component } from 'react'

export class Edit extends Component {

    constructor(props) {
        super(props);
        this.state = {
            id: '',
            name: '',
            price: ''
        };
    }

    ChangeHandle = (event) => {
        this.setState({ [event.target.name]: event.target.value });
        console.log(this.state);

    }
    SubmitHandle = (event) => {
        event.preventDefault();
        console.log(this.state);
        fetch(`http://localhost:3000/products/${this.state.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(this.state)
        })
            .then(response => {
                console.log(response);
                if (response.status === 200) {
                    console.log('Product updated successfully');
                    alert('Product updated successfully');
                    window.location.href = '/';
                }
            })
    }

    componentDidMount() {
        const id = window.location.pathname.split('/')[2];
        fetch(`http://localhost:3000/products/${id}`)
            .then(response => response.json())
            .then(data => {
                console.log(data);
                this.setState({
                    id: data.id,
                    name: data.name,
                    price: data.price
                });
            });
    }

    render() {
        //its the same as const name=this.state.name; const price=this.state.price; and its a destructuring assignment
        const { name, price } = this.state;
        return (
            <div className='container'>
                <h1 className='text-center alert alert-success'>Edit Product</h1>
                <form className='container' method='POST' onSubmit={this.SubmitHandle}>
                    {/* name */}
                    <div className='row mb-3'>
                        <div classNmae='col'>
                            <label className='col-sm-2 col-form-label' for="name">Name</label>
                            <input type='text' name='name' id="name" className='form-control col-sm-10' defaultValue={name} onChange={this.ChangeHandle} required />
                        </div>
                    </div>
                    {/* price */}
                    <div className='row mb-3'>
                        <div classNmae='col'>
                            <label className='col-sm-2 col-form-label' for="price">Price</label>
                            <input type='number' name='price' id="price" className='form-control col-sm-10' defaultValue={price} onChange={this.ChangeHandle} required />
                        </div>
                    </div>
                    {/* submit */}
                    <div className='row mb-3'>
                        <div classNmae='col'>
                            <input type='reset' value='Reset' className='btn btn-warning mx-3 ' />
                            <input type='submit' value='Update Product' className='btn btn-success ' />
                        </div>
                    </div>
                </form>
            </div>
        )
    }
}

export default Edit