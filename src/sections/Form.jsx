import React, { Component } from 'react'
import Result from './Result';

export default class Form extends Component {
  
    constructor(){
        super()
        this.state={ 
            title:'',
            description:'',
            toDos: []
        }
    }

    handleClick=(e)=>{
        e.preventDefault();
        let currentList = this.state.toDos;
        let newList = {
            title: this.state.title,
            description: this.state.description
        }
        currentList.push(newList)

        this.setState({
            toDos: currentList
        })
        
    }
  
    titleChange=(e)=>{
        this.setState({
            title:e.target.value
        })
    }

    descriptionChange=(e)=>{
        this.setState({
            description:e.target.value
        })
    }

    filterData=(e) => {
        console.log(e)
        let currentList = this.state.toDos;
        let newList = currentList.filter( item => item.title !== e.title )
        
        this.setState({
            toDos: newList
        })
    }
  
    render() {
        return (
            <div>
                <div>
                    <form className='form'>
                        <input type="text" placeholder='your task' onChange={this.titleChange} />
                        <input type="text" placeholder='describe it' onChange={this.descriptionChange} />
                        <button onClick={this.handleClick}>Add</button>
                    </form>
                </div>
                <Result data={this.state.toDos} filter={this.filterData} />
            </div>
        )
    }
}
