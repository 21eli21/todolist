import React from 'react'

export default function Result(props) {
    return (
        <div>
            <h1>my todo list:</h1>
            <ul>
                {
                    props.data.map(item => {
                        return (
                            <li>{item.title}: {item.description} <button onClick={() => props.filter(item)}>ِDone</button></li>
                        )
                    })
                }
            </ul>
        </div>
    )
}
