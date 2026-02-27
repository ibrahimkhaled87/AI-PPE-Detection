import React from "react";

function Input(props) {
    return <div className="Input">
        <p>{props.label}</p>
        <input type="text" name={props.label} id={props.label} onChange={props.onChange}/>
    </div>
}

export default Input;