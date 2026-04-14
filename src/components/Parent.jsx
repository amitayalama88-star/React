import React from 'react'
import Child from './Child'

function Parent({name, id, course}) {
    // console.log(props)
  return (
    <div>
      <h1> this is the parent compoenents</h1>
      {/* <h4>Name: {props.name}</h4>
      <h4>Id: {props.id}</h4> */}
      {/* <Child name = {props.name} id = {props.id} course =(props.course}/>
      
      */}
      {/* <h4>Name: {name}</h4>
      <h3>Id: {id}</h3>
      <h3>Course: {course}</h3> */}
      <Child name={name} Id={id} Course = {course}/>
    </div>
  )
}

export default Parent
